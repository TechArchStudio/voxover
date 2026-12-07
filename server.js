// Voxover credit server (Cloudflare Worker).
// Serves the website files and a small API that keeps every user's monthly credit balance in KV.
// 1 credit = 1 character. Balances reset on the 1st of every month (UTC).
//
//   POST /api/balance     { device, key? }          → current plan and credits left
//   POST /api/activate    { device, key }           → checks a Gumroad license and links it to this browser
//   POST /api/deactivate  { device, key }           → removes the license from this browser
//   POST /api/spend       { device, key?, credits } → takes credits before a voiceover is made
//   POST /api/refund      { spendId }               → gives them back if the voiceover failed
import { CONFIG } from "./config.js";

const DAY = 864e5;
const USAGE_TTL = 62 * 86400;          // usage counters live a little longer than a month
const DEVICE_RE = /^[A-Za-z0-9-]{16,64}$/;
const CORS = {
  "access-control-allow-origin": "*",
  "access-control-allow-methods": "POST, OPTIONS",
  "access-control-allow-headers": "content-type"
};

const json = (data, status = 200) => new Response(JSON.stringify(data), {
  status, headers: { "content-type": "application/json", "cache-control": "no-store", ...CORS }
});
const fail = (status, error, extra = {}) => json({ ok: false, error, ...extra }, status);

const period = (d = new Date()) => d.toISOString().slice(0, 7);
const resetsAt = (d = new Date()) => new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 1)).toISOString();
async function hash(s) {
  const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode("voxover:" + s));
  return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, "0")).join("").slice(0, 40);
}
const planById = id => CONFIG.plans.find(p => p.id === id) || null;
const productIds = () => [...new Set([CONFIG.gumroadProductId, ...CONFIG.plans.map(p => p.productId)].filter(Boolean))];

// Which plan a Gumroad purchase is for: its own product, then the tier name, then the price
function planFromPurchase(productId, p) {
  const own = CONFIG.plans.find(x => x.productId && x.productId === productId);
  if (own) return own;
  const tier = String(p.variants || "").toLowerCase();
  const byName = CONFIG.plans.find(x => new RegExp(`(^|[^a-z])${x.name.toLowerCase()}([^a-z]|$)`).test(tier));
  if (byName) return byName;
  const cents = Number(p.price);
  return CONFIG.plans.find(x => x.cents === cents) || null;
}

// Asks Gumroad whether a license key belongs to an active Voxover subscription
async function checkLicense(key) {
  const ids = productIds();
  if (!ids.length) return { error: "Subscriptions are not open yet." };
  let last = "That license key was not found.";
  for (const id of ids) {
    const body = new URLSearchParams({ product_id: id, license_key: key, increment_uses_count: "false" });
    const r = await fetch("https://api.gumroad.com/v2/licenses/verify", { method: "POST", body });
    const d = await r.json().catch(() => ({}));
    if (!d.success) { last = d.message || last; continue; }
    const p = d.purchase || {};
    if (p.refunded || p.chargebacked) return { error: "This purchase was refunded, so the plan is not active.", ended: true };
    if (p.subscription_ended_at || p.subscription_failed_at) return { error: "This subscription is no longer active. Renew it on Gumroad to use it again.", ended: true };
    const plan = planFromPurchase(id, p);
    if (!plan) return { error: "This purchase does not match a Voxover plan. Please contact support." };
    return { plan: plan.id, email: p.email || "" };
  }
  return { error: last, notFound: true };
}

async function readJSON(kv, k) { try { return JSON.parse(await kv.get(k) || "null"); } catch (e) { return null; } }
const readNum = async (kv, k) => Number(await kv.get(k)) || 0;

// Works out who is asking and how many credits they have this month
async function account(env, req, body) {
  const device = String(body.device || "");
  if (!DEVICE_RE.test(device)) return { error: fail(400, "Missing browser ID. Reload the page and try again.") };
  const now = period();
  const key = String(body.key || "").trim();
  if (key) {
    const h = await hash(key);
    let lic = await readJSON(env.CREDITS, "lic:" + h);
    if (!lic || !lic.devices.includes(device)) return { error: fail(401, "This license is not active in this browser. Activate it again.", { license: "inactive" }) };
    // Re-check the subscription with Gumroad once a day; keep it if Gumroad can't be reached
    if (Date.now() - (lic.checked || 0) > DAY) {
      try {
        const c = await checkLicense(key);
        if (c.plan) { lic = { ...lic, plan: c.plan, email: c.email || lic.email, checked: Date.now() }; await env.CREDITS.put("lic:" + h, JSON.stringify(lic)); }
        else if (c.ended || c.notFound) {
          await env.CREDITS.delete("lic:" + h);
          return { error: fail(401, c.error, { license: "ended" }) };
        }
      } catch (e) { /* Gumroad unreachable: keep the plan */ }
    }
    const plan = planById(lic.plan);
    if (!plan) return { error: fail(401, "This license does not match a Voxover plan.", { license: "ended" }) };
    const uKey = `u:${now}:L:${h}`;
    const used = await readNum(env.CREDITS, uKey);
    return { plan: plan.id, planName: plan.name, email: lic.email, limit: plan.credits, used, left: Math.max(0, plan.credits - used), keys: [uKey] };
  }
  const uKey = `u:${now}:D:${device}`;
  const ip = req.headers.get("cf-connecting-ip") || "unknown";
  const nKey = `u:${now}:N:${await hash(ip)}`;
  const [used, netUsed] = await Promise.all([readNum(env.CREDITS, uKey), readNum(env.CREDITS, nKey)]);
  const left = Math.max(0, Math.min(CONFIG.freeCredits - used, CONFIG.freeCreditsPerNetwork - netUsed));
  return { plan: "free", planName: "Free", limit: CONFIG.freeCredits, used, left, keys: [uKey, nKey] };
}
const view = a => ({ ok: true, plan: a.plan, planName: a.planName, email: a.email || "", limit: a.limit, used: a.used, left: a.left, resetsAt: resetsAt() });

async function api(path, env, req) {
  if (!env.CREDITS) return fail(503, "The credit server is not set up yet (missing KV binding CREDITS).");
  let body = {};
  try { body = await req.json(); } catch (e) { body = {}; }

  if (path === "/api/balance") {
    const a = await account(env, req, body);
    return a.error || json(view(a));
  }

  if (path === "/api/activate") {
    const device = String(body.device || ""), key = String(body.key || "").trim();
    if (!DEVICE_RE.test(device)) return fail(400, "Missing browser ID. Reload the page and try again.");
    if (key.length < 8 || key.length > 100) return fail(400, "Paste the license key from your Gumroad receipt email.");
    const h = await hash(key);
    const lic = await readJSON(env.CREDITS, "lic:" + h) || { devices: [] };
    if (!lic.devices.includes(device) && lic.devices.length >= CONFIG.maxDevices) {
      return fail(403, `This key is already active on ${CONFIG.maxDevices} browsers. Remove it from one of them first.`);
    }
    let c;
    try { c = await checkLicense(key); } catch (e) { return fail(502, "Could not reach Gumroad. Try again in a minute."); }
    if (!c.plan) return fail(400, c.error);
    const devices = lic.devices.includes(device) ? lic.devices : [...lic.devices, device];
    await env.CREDITS.put("lic:" + h, JSON.stringify({ plan: c.plan, email: c.email, checked: Date.now(), devices }));
    const a = await account(env, req, { device, key });
    return a.error || json(view(a));
  }

  if (path === "/api/deactivate") {
    const device = String(body.device || ""), key = String(body.key || "").trim();
    if (key) {
      const h = await hash(key);
      const lic = await readJSON(env.CREDITS, "lic:" + h);
      if (lic) await env.CREDITS.put("lic:" + h, JSON.stringify({ ...lic, devices: lic.devices.filter(d => d !== device) }));
    }
    return json({ ok: true });
  }

  if (path === "/api/spend") {
    const n = Math.ceil(Number(body.credits));
    if (!Number.isFinite(n) || n < 1 || n > 5e6) return fail(400, "Nothing to generate.");
    const a = await account(env, req, body);
    if (a.error) return a.error;
    if (n > a.left) return fail(402, "Not enough credits", { ...view(a), ok: false, needed: n });
    await Promise.all(a.keys.map(async k => env.CREDITS.put(k, String((await readNum(env.CREDITS, k)) + n), { expirationTtl: USAGE_TTL })));
    const spendId = crypto.randomUUID();
    await env.CREDITS.put("sp:" + spendId, JSON.stringify({ keys: a.keys, n }), { expirationTtl: 3600 });
    return json({ ...view({ ...a, used: a.used + n, left: a.left - n }), spendId, spent: n });
  }

  if (path === "/api/refund") {
    const id = String(body.spendId || "");
    const sp = /^[0-9a-f-]{36}$/.test(id) ? await readJSON(env.CREDITS, "sp:" + id) : null;
    if (!sp) return json({ ok: true, refunded: 0 });
    await env.CREDITS.delete("sp:" + id);
    await Promise.all(sp.keys.map(async k => env.CREDITS.put(k, String(Math.max(0, (await readNum(env.CREDITS, k)) - sp.n)), { expirationTtl: USAGE_TTL })));
    return json({ ok: true, refunded: sp.n });
  }

  return fail(404, "Unknown API route.");
}

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    if (url.pathname.startsWith("/api/")) {
      if (req.method === "OPTIONS") return new Response(null, { headers: CORS });
      if (req.method !== "POST") return fail(405, "Use POST.");
      try { return await api(url.pathname, env, req); }
      catch (e) { console.error(e); return fail(500, "The credit server had a problem. Try again."); }
    }
    return env.ASSETS.fetch(req);
  }
};
