// Voxover UI
import { CONFIG } from "./config.js";
const $ = id => document.getElementById(id);


/* ---------- Voices: 28 English + 13 other-language originals + 72 blends = 113 ---------- */
const ORIGINALS = [
  ["af_heart","Heart","A"],["af_bella","Bella","A-"],["af_nicole","Nicole","B-"],["af_aoede","Aoede","C+"],
  ["af_kore","Kore","C+"],["af_sarah","Sarah","C+"],["af_nova","Nova","C"],["af_alloy","Alloy","C"],
  ["af_sky","Sky","C-"],["af_jessica","Jessica","D"],["af_river","River","D"],
  ["am_michael","Michael","C+"],["am_fenrir","Fenrir","C+"],["am_puck","Puck","C+"],["am_echo","Echo","D"],
  ["am_eric","Eric","D"],["am_liam","Liam","D"],["am_onyx","Onyx","D"],["am_santa","Santa","D-"],["am_adam","Adam","F+"],
  ["bf_emma","Emma","B-"],["bf_isabella","Isabella","C"],["bf_alice","Alice","D"],["bf_lily","Lily","D"],
  ["bm_george","George","C"],["bm_fable","Fable","C"],["bm_lewis","Lewis","D+"],["bm_daniel","Daniel","D"]
];
const BLENDS = `Aurora|af_heart:6,af_bella:4
Willow|af_heart:7,af_nicole:3
Maple|af_heart:5,af_sarah:5
Ivy|af_bella:6,af_nova:4
Harper|af_bella:5,af_kore:5
Juniper|af_heart:6,af_aoede:4
Skylar|af_sky:5,af_heart:5
Paige|af_sarah:6,af_bella:4
Quinn|af_kore:6,af_heart:4
Sadie|af_nova:5,af_sarah:5
Hazel|af_aoede:6,af_bella:4
Delilah|af_nicole:6,af_bella:4
Stella|af_heart:4,af_bella:3,af_kore:3
Brooke|af_alloy:5,af_heart:5
Wren|af_nicole:5,af_sky:5
Mila|af_bella:7,af_sky:3
Celeste|af_aoede:5,af_nicole:5
Jade|af_kore:5,af_nova:5
Tessa|af_heart:8,af_river:2
Lena|af_sarah:5,af_alloy:5
Faye|af_heart:7,af_jessica:3
Nora|af_heart:5,af_kore:3,af_sarah:2
Piper|af_sky:6,af_bella:4
Vivian|af_bella:5,af_aoede:3,af_nicole:2
Atlas|am_michael:6,am_fenrir:4
Bennett|am_michael:5,am_puck:5
Cole|am_fenrir:6,am_onyx:4
Dexter|am_puck:6,am_echo:4
Ezra|am_michael:7,am_liam:3
Felix|am_puck:5,am_eric:5
Grant|am_fenrir:7,am_michael:3
Hudson|am_echo:5,am_michael:5
Jasper|am_liam:5,am_puck:5
Knox|am_onyx:6,am_fenrir:4
Logan|am_eric:6,am_michael:4
Miles|am_michael:5,am_echo:3,am_puck:2
Nolan|am_fenrir:5,am_puck:5
Owen|am_liam:6,am_michael:4
Reid|am_echo:6,am_fenrir:4
Silas|am_onyx:5,am_michael:5
Tucker|am_puck:7,am_liam:3
Vance|am_fenrir:5,am_onyx:3,am_michael:2
Wade|am_eric:5,am_fenrir:5
Xavier|am_michael:6,am_adam:4
Zane|am_echo:5,am_onyx:5
Rowan|am_michael:7,am_santa:3
Beatrice|bf_emma:6,bf_isabella:4
Clara|bf_emma:7,bf_alice:3
Eleanor|bf_isabella:6,bf_lily:4
Florence|bf_emma:5,bf_lily:5
Georgia|bf_alice:5,bf_isabella:5
Imogen|bf_emma:5,bf_isabella:3,bf_alice:2
Lucy|bf_lily:6,bf_emma:4
Matilda|bf_isabella:7,bf_emma:3
Penelope|bf_alice:6,bf_emma:4
Rosalind|bf_lily:5,bf_isabella:5
Sophie|bf_emma:8,bf_lily:2
Victoria|bf_isabella:5,bf_alice:3,bf_lily:2
Alistair|bm_george:6,bm_fable:4
Rupert|bm_fable:6,bm_lewis:4
Edmund|bm_george:5,bm_daniel:5
Hugo|bm_lewis:5,bm_george:5
Oliver|bm_fable:7,bm_george:3
Percival|bm_daniel:6,bm_fable:4
Reginald|bm_george:7,bm_lewis:3
Sebastian|bm_fable:5,bm_daniel:5
Theodore|bm_george:4,bm_fable:4,bm_lewis:2
Winston|bm_lewis:6,bm_daniel:4
Adele|af_heart:5,bf_emma:5
Camille|bf_emma:6,af_bella:4
Graham|am_michael:5,bm_george:5
Lionel|bm_fable:6,am_fenrir:4`;

// Kokoro voices in other languages. The first letter of the id is the language.
const WORLD = [
  ["ef_dora","Dora"],["em_alex","Alex"],["em_santa","Santiago"],
  ["ff_siwis","Siwis"],
  ["if_sara","Sara"],["im_nicola","Nicola"],
  ["pf_dora","Dóra"],["pm_alex","Álex"],["pm_santa","Santos"],
  ["hf_alpha","Alpha"],["hf_beta","Beta"],["hm_omega","Omega"],["hm_psi","Psi"]
];
// Languages in display order. "accent" is the value used by filters and groups.
const LANGS = [
  { code: "a", accent: "American", label: "English (US)", short: "English US", flag: "🇺🇸" },
  { code: "b", accent: "British", label: "English (UK)", short: "English UK", flag: "🇬🇧" },
  { code: "e", accent: "Spanish", label: "Spanish", short: "Español", flag: "🇪🇸", beta: true, hello: n => `Hola, soy ${n}. Así suena mi voz en Voxover.` },
  { code: "f", accent: "French", label: "French", short: "Français", flag: "🇫🇷", beta: true, hello: n => `Bonjour, je m'appelle ${n}. Voici ma voix sur Voxover.` },
  { code: "i", accent: "Italian", label: "Italian", short: "Italiano", flag: "🇮🇹", beta: true, hello: n => `Ciao, sono ${n}. Ecco come suona la mia voce su Voxover.` },
  { code: "p", accent: "Portuguese", label: "Portuguese (Brazil)", short: "Português", flag: "🇧🇷", beta: true, hello: n => `Olá, eu sou ${n}. É assim que a minha voz soa no Voxover.` },
  { code: "h", accent: "Hindi", label: "Hindi", short: "हिन्दी", flag: "🇮🇳", beta: true, hello: () => `नमस्ते, यह मेरी आवाज़ है। आपका स्वागत है।` }
];
const LANG_BY_CODE = Object.fromEntries(LANGS.map(l => [l.code, l]));
const LANG_BY_ACCENT = Object.fromEntries(LANGS.map(l => [l.accent, l]));
const NAME = Object.fromEntries([...ORIGINALS, ...WORLD].map(([id, n]) => [id, n]));
const accentOf = id => (LANG_BY_CODE[id[0]] || LANGS[0]).accent;
const genderOf = id => id[1] === "f" ? "Female" : "Male";
const recipeText = mix => {
  const t = mix.reduce((s, [, w]) => s + w, 0);
  return mix.map(([id, w]) => `${NAME[id]} ${Math.round(w / t * 100)}%`).join(" · ");
};
const VOICES = [
  ...ORIGINALS.map(([id, name, grade]) => ({
    id, name, grade, type: "Original", gender: genderOf(id), accent: accentOf(id), mix: [[id, 1]],
    top: ["A", "A-", "B-"].includes(grade)
  })),
  ...WORLD.map(([id, name]) => ({ id, name, type: "Original", gender: genderOf(id), accent: accentOf(id), mix: [[id, 1]], world: true })),
  ...BLENDS.trim().split("\n").map((line, i) => {
    const [name, r] = line.split("|");
    const mix = r.split(",").map(p => { const [id, w] = p.split(":"); return [id, +w]; });
    const accents = new Set(mix.map(([id]) => accentOf(id)));
    return { id: "blend_" + name.toLowerCase(), name, type: "Blend", gender: genderOf(mix[0][0]),
      accent: accents.size > 1 ? "Transatlantic" : accentOf(mix[0][0]), mix };
  })
];
VOICES.forEach(v => {
  v.recipe = v.world ? "Original voice · Beta"
    : v.type === "Original" ? `Original voice${v.top ? " · Top pick" : ""}` : recipeText(v.mix);
});
const FREE_COUNT = VOICES.filter(v => v.type === "Original").length;
// "English (US)", "Mixed English", "Spanish"… shown on cards and used by search
const langLabel = v => v.accent === "Transatlantic" ? "Mixed English" : LANG_BY_ACCENT[v.accent].label;
const langText = v => {
  const l = LANG_BY_ACCENT[v.accent];
  return `${langLabel(v)} ${l ? l.short : "english"} ${v.accent}`;
};

/* ---------- Toast ---------- */
let toastT;
function toast(msg) {
  const t = $("toast");
  t.textContent = msg;
  t.classList.add("on");
  clearTimeout(toastT);
  toastT = setTimeout(() => t.classList.remove("on"), 3200);
}

/* ---------- Hero waveform ---------- */
$("heroWave").innerHTML = Array.from({ length: 40 }, (_, i) => {
  const h = 18 + Math.round(Math.abs(Math.sin(i * 0.55) * Math.cos(i * 0.21)) * 82);
  return `<i style="--h:${h}%;--d:${(i % 10) * -0.16}s"></i>`;
}).join("");

/* ---------- Engine (web worker) ---------- */
let worker = null, engineReady = false, engineDevice = "";
const pending = new Map();
let reqId = 0;
let loadWaiters = [];
let onLoadProgress = null;

function setEngine(text, ok) {
  const p = $("engine");
  p.textContent = text;
  p.classList.toggle("ok", !!ok);
}
function failAll(msg) {
  for (const [, p] of pending) p.reject(new Error(msg));
  pending.clear();
  loadWaiters.forEach(w => w.reject(new Error(msg)));
  loadWaiters = [];
}
function startWorker() {
  if (worker) return;
  try {
    worker = new Worker("worker.js", { type: "module" });
  } catch (e) {
    setEngine("Engine: unsupported browser");
    throw new Error("This browser cannot run the voice engine. Try the latest Chrome or Safari.");
  }
  worker.onmessage = e => {
    const d = e.data;
    if (d.type === "progress") {
      const pct = d.total ? d.loaded / d.total : 0;
      setEngine(`Engine: loading ${Math.round(pct * 100)}%`);
      if (onLoadProgress) onLoadProgress(pct, d.loaded, d.total);
    } else if (d.type === "ready") {
      engineReady = true;
      engineDevice = d.device === "webgpu" ? "WebGPU" : "CPU";
      setEngine(`Engine: ready · ${engineDevice}`, true);
      loadWaiters.forEach(w => w.resolve());
      loadWaiters = [];
    } else if (d.type === "audio") {
      const p = pending.get(d.id);
      if (p) { pending.delete(d.id); p.resolve(d.audio); }
    } else if (d.type === "error") {
      if (d.id != null && pending.has(d.id)) {
        const p = pending.get(d.id); pending.delete(d.id); p.reject(new Error(d.message));
      } else {
        setEngine("Engine: error");
        loadWaiters.forEach(w => w.reject(new Error(d.message)));
        loadWaiters = [];
      }
    }
  };
  worker.onerror = e => {
    e.preventDefault();
    setEngine("Engine: error");
    failAll("The voice engine could not start. Check your connection and reload the page.");
    worker = null;
  };
}
function ensureEngine() {
  if (engineReady) return Promise.resolve();
  startWorker();
  return new Promise((resolve, reject) => {
    loadWaiters.push({ resolve, reject });
    worker.postMessage({ type: "load" });
  });
}
async function synth(text, mix, speed) {
  await ensureEngine();
  const id = ++reqId;
  const sorted = [...mix].sort((a, b) => b[1] - a[1]);
  return new Promise((resolve, reject) => {
    pending.set(id, { resolve, reject });
    worker.postMessage({ type: "generate", id, text, mix: sorted, speed });
  });
}

/* ---------- Audio helpers ---------- */
const RATE = 24000;
function toWav(samples) {
  const buf = new ArrayBuffer(44 + samples.length * 2), v = new DataView(buf);
  const w = (o, s) => { for (let i = 0; i < s.length; i++) v.setUint8(o + i, s.charCodeAt(i)); };
  w(0, "RIFF"); v.setUint32(4, 36 + samples.length * 2, true); w(8, "WAVE"); w(12, "fmt ");
  v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, RATE, true);
  v.setUint32(28, RATE * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true); w(36, "data");
  v.setUint32(40, samples.length * 2, true);
  for (let i = 0; i < samples.length; i++) {
    const x = Math.max(-1, Math.min(1, samples[i]));
    v.setInt16(44 + i * 2, x < 0 ? x * 0x8000 : x * 0x7fff, true);
  }
  return new Blob([buf], { type: "audio/wav" });
}
function concat(pieces) {
  const len = pieces.reduce((s, p) => s + p.length, 0), out = new Float32Array(len);
  let o = 0;
  for (const p of pieces) { out.set(p, o); o += p.length; }
  return out;
}
const silence = sec => new Float32Array(Math.round(RATE * Math.max(0, sec)));
const fmtTime = s => { const m = Math.floor(s / 60), r = Math.round(s % 60); return m ? `${m}:${String(r).padStart(2, "0")}` : `${r}s`; };

/* ---------- Script → plan of speech and pauses ---------- */
function sentences(t) {
  const list = t.replace(/\s+/g, " ").trim().match(/[^.!?…।]+[.!?…।]+["'’”)\]]*|[^.!?…।]+$/g) || [];
  const out = [];
  for (let s of list) {
    s = s.trim();
    while (s.length > 280) {
      let cut = s.lastIndexOf(",", 280);
      if (cut < 80) cut = s.lastIndexOf(" ", 280);
      if (cut < 1) cut = 280;
      out.push(s.slice(0, cut + 1).trim());
      s = s.slice(cut + 1).trim();
    }
    if (/[\p{L}\p{N}]/u.test(s)) out.push(s);
  }
  return out;
}
function buildPlan(text, gap) {
  const plan = [];
  const parts = text.split(/\[pause(?:\s+([\d.]+)\s*s?)?\]/i);
  parts.forEach((part, i) => {
    if (i % 2 === 1) { plan.push({ sil: part ? Math.min(parseFloat(part) || 0.8, 10) : 0.8 }); return; }
    if (part === undefined) return;
    const paras = part.split(/\n\s*\n/);
    paras.forEach((p, pi) => {
      const cs = sentences(p);
      cs.forEach((c, ci) => { plan.push({ text: c }); if (ci < cs.length - 1) plan.push({ sil: gap }); });
      if (pi < paras.length - 1 && cs.length) plan.push({ sil: gap * 2 + 0.3 });
    });
  });
  // tidy: no leading/trailing silence, merge neighbours, gap between speech from adjacent parts
  const out = [];
  for (const s of plan) {
    const last = out[out.length - 1];
    if (s.sil != null) {
      if (!out.length) continue;
      if (last.sil != null) last.sil = Math.max(last.sil, s.sil); else out.push({ ...s });
    } else {
      if (last && last.text != null) out.push({ sil: gap });
      out.push(s);
    }
  }
  while (out.length && out[out.length - 1].sil != null) out.pop();
  return out;
}

/* ---------- Plans and credits (1 credit = 1 character; balances live on the credit server, server.js) ---------- */
const LIC_KEY = "voiceStudio.license", DEV_KEY = "voiceStudio.device";
try { localStorage.removeItem("voiceStudio.pro"); } catch (e) { /* old Pro/Unlimited license format */ }
const DEVICE_RE = /^[A-Za-z0-9-]{16,64}$/;
let device = "";
try { device = localStorage.getItem(DEV_KEY) || ""; } catch (e) { device = ""; }
if (!DEVICE_RE.test(device)) {
  device = self.crypto && crypto.randomUUID ? crypto.randomUUID()
    : Array.from({ length: 32 }, () => "0123456789abcdef"[Math.floor(Math.random() * 16)]).join("");
  try { localStorage.setItem(DEV_KEY, device); } catch (e) { /* storage unavailable */ }
}
let lic = null;
try { lic = JSON.parse(localStorage.getItem(LIC_KEY) || "null"); } catch (e) { lic = null; }
let bal = null;        // last balance from the server: { plan, limit, used, left, resetsAt }
let balError = "";
const fmtN = n => Math.round(n).toLocaleString("en-US");
const planInfo = id => CONFIG.plans.find(p => p.id === id) || null;
const plan = () => (lic && lic.key) ? (lic.plan || "starter") : "free";
const isPaid = () => plan() !== "free";
const planName = () => isPaid() ? (planInfo(plan()) || { name: "Paid" }).name : "Free";
const buyUrl = p => (p && p.url) || CONFIG.gumroadUrl;
const shopReady = () => !!(CONFIG.gumroadUrl || CONFIG.plans.some(p => p.url));
const minutesOf = credits => { const m = credits / 900; return m < 90 ? `≈ ${Math.max(1, Math.round(m))} min of audio` : `≈ ${Math.round(m / 60)} hours of audio`; };
const resetDate = () => bal && bal.resetsAt ? new Date(bal.resetsAt).toLocaleDateString("en-US", { month: "long", day: "numeric" }) : "the 1st of next month";
function saveLic() {
  try { lic ? localStorage.setItem(LIC_KEY, JSON.stringify(lic)) : localStorage.removeItem(LIC_KEY); } catch (e) { /* storage unavailable */ }
}

// GitHub Pages can't run the credit server, so pages opened there talk to the Worker instead
const API_BASE = CONFIG.apiBase || (/\.github\.io$/i.test(location.hostname) ? (CONFIG.creditServer || "") : "");
// When no credit server can be reached (e.g. it is blocked on the visitor's network),
// free credits are counted in this browser so the free plan keeps working.
let localMode = false;
const LOCAL_KEY = "voiceStudio.localCredits";
function localUsage() {
  const period = new Date().toISOString().slice(0, 7);
  let u = null;
  try { u = JSON.parse(localStorage.getItem(LOCAL_KEY) || "null"); } catch (e) { u = null; }
  return u && u.period === period && Number.isFinite(u.used) ? u : { period, used: 0 };
}
function localBalance() {
  const u = localUsage(), d = new Date();
  return { ok: true, local: true, plan: "free", planName: "Free", limit: CONFIG.freeCredits, used: u.used,
    left: Math.max(0, CONFIG.freeCredits - u.used), resetsAt: new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 1)).toISOString() };
}
function localAdd(n) {
  const u = localUsage();
  u.used = Math.max(0, u.used + n);
  try { localStorage.setItem(LOCAL_KEY, JSON.stringify(u)); } catch (e) { /* storage unavailable */ }
}
const noServer = d => !!(d && d.noServer);

async function api(path, body = {}) {
  const payload = { device, ...(lic && lic.key ? { key: lic.key } : {}), ...body };
  let r;
  try {
    r = await fetch(`${API_BASE}/api/${path}`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(payload) });
  } catch (e) {
    const err = new Error("Could not reach the credit server. Check your connection and try again."); err.offline = true; throw err;
  }
  const d = await r.json().catch(() => ({ ok: false, noServer: true, error: "The credit server could not be reached from this address." }));
  d.status = r.status;
  // The license was removed or the subscription ended: fall back to the free plan in this browser
  if ((d.license === "inactive" || d.license === "ended") && lic) {
    lic = null; saveLic(); renderPlan();
    toast(d.error);
  }
  return d;
}
function goLocal() {
  localMode = true;
  bal = localBalance(); balError = "";
}
async function refreshBalance() {
  try {
    let d = await api("balance");
    if (!d.ok && d.license) d = await api("balance");
    if (d.ok) { localMode = false; bal = d; balError = ""; if (lic && d.plan !== "free" && lic.plan !== d.plan) { lic.plan = d.plan; saveLic(); renderPlan(); } }
    else if (noServer(d) && !isPaid()) goLocal();
    else balError = d.error;
  } catch (e) {
    if (!isPaid()) goLocal(); else balError = e.message;
  }
  renderCredits();
}
function renderCredits() {
  const pill = $("credits");
  if (bal) {
    pill.textContent = `${fmtN(bal.left)} credits`;
    pill.title = `${fmtN(bal.left)} of ${fmtN(bal.limit)} credits left this month (${planName()} plan). Resets on ${resetDate()}.` +
      (bal.local ? " Counted in this browser because the credit server can't be reached." : "");
    pill.classList.toggle("low", bal.left < Math.min(200, bal.limit * 0.1));
  } else {
    pill.textContent = balError ? "Credits offline" : "Credits…";
    pill.title = balError || "Loading your credits";
  }
  updateMeta();
}

// Asks for more credits or a paid feature
const upsell = $("upsell");
function showUpsell(title, text) {
  $("upTitle").textContent = title;
  $("upText").textContent = text;
  try { upsell.showModal(); } catch (e) { $("pricing").scrollIntoView({ behavior: "smooth" }); }
  return false;
}
const needPaid = text => showUpsell("Included in every paid plan", text);
function needCredits(n) {
  const left = bal ? bal.left : 0;
  return showUpsell("Not enough credits",
    `This needs ${fmtN(n)} credits and you have ${fmtN(left)} left this month. ` +
    (isPaid() ? `Move to a bigger plan for more credits, or wait until ${resetDate()} when your credits renew.`
      : `Paid plans start at ${CONFIG.plans[0].price} a month for ${fmtN(CONFIG.plans[0].credits)} credits, or wait until ${resetDate()} for ${fmtN(CONFIG.freeCredits)} new free credits.`));
}
$("upClose").addEventListener("click", () => upsell.close());
$("upGo").addEventListener("click", () => upsell.close());
upsell.addEventListener("click", e => { if (e.target === upsell) upsell.close(); });

// Takes credits before a voiceover is made; returns a spend ID (refund it if generation fails) or null
function spendLocal(n) {
  goLocal();
  if (n > bal.left) { renderCredits(); needCredits(n); return null; }
  localAdd(n);
  bal = localBalance(); renderCredits();
  return "local:" + n;
}
async function spendCredits(n) {
  if (localMode && !isPaid()) return spendLocal(n);
  let d;
  try { d = await api("spend", { credits: n }); }
  catch (e) { if (!isPaid()) return spendLocal(n); setProg(0, e.message); return null; }
  if (noServer(d) && !isPaid()) return spendLocal(n);
  if (!d.ok && d.license) {
    try { d = await api("spend", { credits: n }); } catch (e) { setProg(0, e.message); return null; }
  }
  if (d.ok) { bal = d; renderCredits(); return d.spendId; }
  if (d.status === 402) { bal = { ...bal, ...d }; renderCredits(); needCredits(n); return null; }
  setProg(0, d.error || "Could not check your credits.");
  return null;
}
function refundCredits(id) {
  if (id && id.startsWith("local:")) { localAdd(-Number(id.slice(6))); bal = localBalance(); renderCredits(); return; }
  if (id) api("refund", { spendId: id }).then(refreshBalance, refreshBalance);
}

/* Pricing cards are built from config.js */
$("plans").innerHTML = `
  <div class="card plan" data-plan="free">
    <h3>Free</h3>
    <div class="price">$0 <small>forever</small></div>
    <div class="cr"><b>${fmtN(CONFIG.freeCredits)}</b> credits / month<span class="note">${minutesOf(CONFIG.freeCredits)}</span></div>
    <ul><li>${FREE_COUNT} original voices in 6 languages</li><li>WAV download</li><li>No sign-up, runs in your browser</li></ul>
    <a class="btn" href="#studio">Start for free</a>
  </div>` + CONFIG.plans.map(p => `
  <div class="card plan${p.popular ? " pop" : ""}" data-plan="${p.id}">
    ${p.popular ? `<div class="badge">Most popular</div>` : ""}
    <h3>${p.name}</h3>
    <div class="price">${p.price} <small>/ month</small></div>
    <div class="cr"><b>${fmtN(p.credits)}</b> credits / month<span class="note">${minutesOf(p.credits)}</span></div>
    <ul><li>All ${VOICES.length} voices, including 72 blends</li><li>MP3 and WAV download</li><li>Batch generation + ZIP</li><li>Save your own voices</li></ul>
    <a class="btn buy" data-buy="${p.id}" target="_blank" rel="noopener">Get ${p.name}</a>
  </div>`).join("");

$("upPlans").innerHTML = CONFIG.plans.map(p => `<b>${p.name}</b> ${p.price}/month · ${fmtN(p.credits)} credits`).join("<br>") +
  `<br><span class="note">Every paid plan unlocks all ${VOICES.length} voices, MP3, batch and saved voices.</span>`;

function renderPlan() {
  const on = isPaid(), p = plan();
  const gp = $("goPro");
  gp.textContent = on ? `${planName()} ✓` : "Upgrade";
  gp.classList.toggle("is-pro", on);
  $("licForm").hidden = on;
  $("licActive").hidden = !on;
  $("licTitle").textContent = on ? `${planName()} is active` : "Already subscribed?";
  $("licNote").textContent = on
    ? `Your ${planName()} plan is active in this browser${bal && bal.email ? " for " + bal.email : ""}. Manage, change or cancel it from your Gumroad receipt email.`
    : "Paste the license key from your Gumroad receipt email to use your plan's credits in this browser.";
  document.querySelectorAll("#plans .plan").forEach(card => {
    const id = card.dataset.plan, b = card.querySelector(".buy");
    card.classList.toggle("cur", id === p);
    if (!b) return;
    b.classList.remove("cur");
    if (id === p) { b.textContent = "Your current plan"; b.removeAttribute("href"); b.classList.add("cur"); }
    else if (buyUrl(planInfo(id))) { b.textContent = `Get ${planInfo(id).name}`; b.href = buyUrl(planInfo(id)); }
    else { b.textContent = "Coming soon"; b.removeAttribute("href"); }
  });
  $("licGo").disabled = !shopReady();
  if (!shopReady() && !on) $("licMsg").textContent = "Subscriptions open soon.";
  document.querySelectorAll(".pro-tag").forEach(t => { t.hidden = on; });
  // MP3 is a paid feature: go back to WAV when the plan ends or the license is removed
  if (!on && $("format").value === "mp3") $("format").value = "wav";
}
$("licGo").addEventListener("click", async () => {
  const key = $("licKey").value.trim();
  if (!key) { $("licMsg").textContent = "Paste your license key first."; return; }
  $("licGo").disabled = true;
  $("licMsg").textContent = "Checking your license…";
  try {
    const d = await api("activate", { key });
    if (noServer(d)) { $("licMsg").textContent = `Plans can't be activated from this address. Open Voxover at ${CONFIG.creditServer || "its main address"} to activate your plan.`; return; }
    if (!d.ok) { $("licMsg").textContent = d.error; return; }
    lic = { key, plan: d.plan }; saveLic();
    bal = d; balError = "";
    $("licKey").value = "";
    $("licMsg").textContent = `${planName()} activated: ${fmtN(d.left)} credits ready to use.`;
    renderAll();
    toast(`${planName()} activated`);
  } catch (err) {
    $("licMsg").textContent = err.message;
  } finally { $("licGo").disabled = !shopReady(); }
});
$("licOut").addEventListener("click", async () => {
  try { await api("deactivate"); } catch (e) { /* the key is removed from this browser anyway */ }
  lic = null; saveLic(); bal = null;
  $("licMsg").textContent = "License removed from this browser.";
  if (!voiceAllowed(currentVoice())) state.voice = "af_heart";
  renderAll();
  refreshBalance();
});

const voiceAllowed = v => !!v && (v.type === "Original" || isPaid());

/* ---------- Saved settings ---------- */
const KEY = "voiceStudio.v2";
let saved = {};
try { saved = JSON.parse(localStorage.getItem(KEY) || "{}"); } catch (e) { saved = {}; }
const state = {
  voice: saved.voice || "af_heart",
  favs: new Set(saved.favs || []),
  recent: Array.isArray(saved.recent) ? saved.recent.filter(x => typeof x === "string").slice(0, 6) : [],
  mine: Array.isArray(saved.mine) ? saved.mine.filter(m => m && m.id && m.name && Array.isArray(m.mix)) : [],
  filter: { q: "", gender: "all", accent: "all", type: "all", fav: false }
};
function persist() {
  try {
    localStorage.setItem(KEY, JSON.stringify({
      voice: state.voice, favs: [...state.favs], recent: state.recent, mine: state.mine,
      script: $("script").value, speed: $("speed").value, gap: $("gap").value, format: $("format").value
    }));
  } catch (e) { /* storage unavailable */ }
}
const mineVoice = m => {
  const lead = [...m.mix].sort((a, b) => b[1] - a[1])[0][0];
  const accents = new Set(m.mix.map(([id]) => accentOf(id)));
  return { id: m.id, name: m.name, type: "Mine", gender: genderOf(lead),
    accent: accents.size > 1 ? "Transatlantic" : accentOf(lead), mix: m.mix, recipe: recipeText(m.mix) };
};
const allVoices = () => [...VOICES, ...state.mine.map(mineVoice)];
const voiceById = id => allVoices().find(v => v.id === id);
const currentVoice = () => voiceById(state.voice) || VOICES[0];

/* ---------- Studio ---------- */
const TEMPLATES = {
  "Shorts hook": "What if AI took over the world overnight? You wake up, grab your phone, and every screen shows the same message. [pause 0.6] Banks, airports, power grids. All controlled by a single system. But here's the twist: it doesn't want to destroy us. It wants to fix everything.",
  "Cheap vs expensive": "This watch costs twenty dollars. This one costs twenty thousand. [pause 0.5] From across the room, can you tell the difference? Let's find out what the extra money actually buys you.",
  "Crypto update": "Bitcoin just broke a key resistance level, and traders are paying attention. [pause 0.5] Here are three things to watch this week before you make your next move.",
  "Story narration": "The town had been quiet for years. Nobody talked about the lighthouse anymore.\n\nThen, one cold night in November, its light came back on."
};
const script = $("script"), speed = $("speed"), gap = $("gap"), format = $("format");
$("templates").innerHTML = Object.keys(TEMPLATES).map(k => `<button type="button" data-t="${k}">${k}</button>`).join("") +
  `<button type="button" data-t="">Clear</button>`;
$("templates").addEventListener("click", e => {
  const b = e.target.closest("button[data-t]");
  if (!b) return;
  script.value = b.dataset.t ? TEMPLATES[b.dataset.t] : "";
  script.focus();
  updateMeta();
});
script.value = saved.script != null ? saved.script : TEMPLATES["Shorts hook"];
if (saved.speed) speed.value = saved.speed;
if (saved.gap != null) gap.value = saved.gap;
if (saved.format === "mp3" && isPaid()) format.value = "mp3";
format.addEventListener("change", () => {
  if (format.value === "mp3" && !isPaid()) { format.value = "wav"; needPaid("MP3 download is part of every paid plan. Free voiceovers download as WAV."); }
  persist();
});

const spokenLen = t => t.replace(/\[pause[^\]]*\]/gi, "").trim().length;
function updateMeta() {
  const t = script.value.replace(/\[pause[^\]]*\]/gi, " ");
  const words = (t.match(/[\p{L}\p{N}'’]+/gu) || []).length;
  const len = spokenLen(script.value);
  $("counts").textContent = `${fmtN(len)} characters · ${words} words`;
  const short = bal && len > bal.left;
  $("creditLine").textContent = bal
    ? `This voiceover uses ${fmtN(len)} credits · ${fmtN(bal.left)} left this month`
    : `This voiceover uses ${fmtN(len)} credits (1 credit = 1 character)`;
  $("creditLine").classList.toggle("short", !!short);
  const est = words / 2.6 / +speed.value;
  $("estimate").textContent = words ? `≈ ${fmtTime(est)} of audio` : "";
  $("speedV").textContent = (+speed.value).toFixed(2) + "×";
  $("gapV").textContent = (+gap.value).toFixed(2) + " s";
  persist();
}
[script, speed, gap].forEach(el => el.addEventListener("input", updateMeta));

function renderSelected() {
  const v = currentVoice();
  $("selAv").textContent = v.name[0];
  $("selAv").style.background = v.gender === "Male" ? "var(--ink)" : "var(--mint)";
  $("selAv").style.color = v.gender === "Male" ? "var(--bg)" : "var(--mintInk)";
  $("selName").textContent = v.name;
  $("selRecipe").textContent = `${v.gender} · ${langLabel(v)} · ${v.recipe}`;
  const l = LANG_BY_ACCENT[v.accent];
  $("langHint").hidden = !(l && l.beta);
  if (l && l.beta) $("langHint").textContent = `${l.flag} Write your script in ${l.label}. Voices in this language are in beta, so some words may sound off.`;
  renderQuick();
}

// Quick picks under the selected voice: current, recent and saved voices, topped up with top picks
const QUICK_DEFAULTS = ["af_heart", "af_bella", "bf_emma", "am_michael", "bm_george", "am_fenrir"];
function renderQuick() {
  const ids = [state.voice, ...state.recent, ...state.favs, ...QUICK_DEFAULTS];
  const seen = new Set(), list = [];
  for (const id of ids) {
    const v = voiceById(id);
    if (!v || seen.has(id) || !voiceAllowed(v)) continue;
    seen.add(id); list.push(v);
    if (list.length >= 8) break;
  }
  $("quickWrap").hidden = list.length < 2;
  $("quick").innerHTML = list.map(v =>
    `<button type="button" data-id="${esc(v.id)}" class="${v.id === state.voice ? "on" : ""}" aria-pressed="${v.id === state.voice}">${state.favs.has(v.id) ? "♥ " : ""}${esc(v.name)}</button>`).join("");
}
$("quick").addEventListener("click", e => {
  const b = e.target.closest("button[data-id]");
  if (b && b.dataset.id !== state.voice) selectVoice(b.dataset.id, false);
});

const setProg = (p, msg) => {
  $("prog").style.width = Math.round(Math.max(0, Math.min(1, p)) * 100) + "%";
  if (msg) $("status").textContent = msg;
};

// MP3 encoder (loaded only when needed)
let lameLoading = null;
function loadScript(src) {
  return new Promise((res, rej) => {
    const s = document.createElement("script");
    s.src = src; s.onload = res; s.onerror = () => rej(new Error("Could not load " + src));
    document.head.append(s);
  });
}
async function toMp3(samples) {
  if (!window.lamejs) { lameLoading = lameLoading || loadScript("https://cdn.jsdelivr.net/npm/lamejs@1.2.1/lame.min.js"); await lameLoading; }
  const enc = new window.lamejs.Mp3Encoder(1, RATE, 128);
  const pcm = new Int16Array(samples.length);
  for (let i = 0; i < samples.length; i++) { const x = Math.max(-1, Math.min(1, samples[i])); pcm[i] = x < 0 ? x * 0x8000 : x * 0x7fff; }
  const parts = [];
  for (let i = 0; i < pcm.length; i += 1152) { const b = enc.encodeBuffer(pcm.subarray(i, i + 1152)); if (b.length) parts.push(new Uint8Array(b)); }
  const end = enc.flush(); if (end.length) parts.push(new Uint8Array(end));
  return new Blob(parts, { type: "audio/mpeg" });
}
async function encode(samples) {
  return format.value === "mp3" && isPaid() ? { blob: await toMp3(samples), ext: "mp3" } : { blob: toWav(samples), ext: "wav" };
}
const fileName = (v, text, ext) => {
  const words = text.replace(/\[pause[^\]]*\]/gi, "").trim().split(/\s+/).slice(0, 5).join(" ");
  return `${v.name}-${words}`.replace(/[^\p{L}\p{N} -]/gu, "").trim().replace(/\s+/g, "-").slice(0, 60) + "." + ext;
};

let busy = false;
async function loadEngineWithBar(base) {
  if (engineReady) return 0;
  onLoadProgress = (pct, l, t) => setProg(pct * base, `Downloading voice model: ${(l / 1048576).toFixed(0)} / ${(t / 1048576).toFixed(0)} MB`);
  setProg(0.01, "Starting the voice engine…");
  try { await ensureEngine(); } finally { onLoadProgress = null; }
  return base;
}
// Turn one script into samples
async function render(text, v, onStep) {
  const plan = buildPlan(text, +gap.value);
  const total = plan.filter(p => p.text != null).length;
  const pieces = [];
  let done = 0;
  for (const step of plan) {
    if (step.sil != null) { pieces.push(silence(step.sil)); continue; }
    onStep(done, total);
    pieces.push(await synth(step.text, v.mix, +speed.value));
    done++;
  }
  return concat(pieces);
}
function lockUI(on) {
  busy = on;
  ["generate", "regen", "batchGo"].forEach(id => { $(id).disabled = on; });
}

const history = [];
async function generate() {
  if (busy) return toast("Please wait, a voice is still being generated.");
  const v = currentVoice();
  if (!voiceAllowed(v)) return needPaid(`${v.name} is a premium voice. All ${FREE_COUNT} original voices are free; paid plans unlock all ${VOICES.length}.`);
  if (!sentences(script.value.replace(/\[pause[^\]]*\]/gi, " ")).length) { setProg(0, "Write a script first."); script.focus(); return; }
  const cost = spokenLen(script.value);
  if (bal && cost > bal.left) return needCredits(cost);
  lockUI(true);
  const t0 = performance.now();
  setProg(0.01, "Checking your credits…");
  const spendId = await spendCredits(cost);
  if (!spendId) { lockUI(false); return; }
  try {
    const base = await loadEngineWithBar(0.35);
    const all = await render(script.value, v, (d, t) => setProg(base + (1 - base) * (d / t), `Generating sentence ${d + 1} of ${t} with ${v.name}…`));
    setProg(0.98, format.value === "mp3" && isPaid() ? "Encoding MP3…" : "Saving…");
    const { blob, ext } = await encode(all);
    const url = URL.createObjectURL(blob);
    const file = fileName(v, script.value, ext);
    const secs = all.length / RATE;
    $("player").src = url;
    $("download").href = url;
    $("download").download = file;
    $("download").textContent = "Download " + ext.toUpperCase();
    $("resInfo").textContent = `${fmtTime(secs)} · ${(blob.size / 1048576).toFixed(1)} MB · ${v.name}`;
    $("result").classList.add("on");
    drawWave(all);
    history.unshift({ url, file, voice: v.name, secs, text: script.value.trim() });
    if (history.length > 12) URL.revokeObjectURL(history.pop().url);
    renderHistory();
    setProg(1, `Done in ${((performance.now() - t0) / 1000).toFixed(0)} s. Press play or download.`);
    $("result").scrollIntoView({ behavior: "smooth", block: "nearest" });
  } catch (err) {
    console.error(err);
    setProg(0, "Something went wrong: " + err.message + " Your credits were returned.");
    refundCredits(spendId);
    toast("Generation failed. See the message in the studio.");
  } finally { lockUI(false); }
}
$("generate").addEventListener("click", generate);
$("regen").addEventListener("click", generate);

let lastWave = null;
function drawWave(samples) {
  lastWave = samples;
  const c = $("waveCanvas"), dpr = window.devicePixelRatio || 1;
  const W = c.clientWidth, H = c.clientHeight;
  if (!W || !H) return;
  c.width = W * dpr; c.height = H * dpr;
  const g = c.getContext("2d");
  g.scale(dpr, dpr);
  g.clearRect(0, 0, W, H);
  g.fillStyle = getComputedStyle(document.body).getPropertyValue("--go").trim() || "#1fae60";
  const bars = Math.max(40, Math.floor(W / 4)), per = Math.max(1, Math.floor(samples.length / bars));
  for (let b = 0; b < bars; b++) {
    let peak = 0;
    for (let i = b * per, e = Math.min(samples.length, i + per); i < e; i += 8) peak = Math.max(peak, Math.abs(samples[i]));
    const h = Math.max(2, Math.min(1, peak * 1.6) * (H - 4));
    g.fillRect(b * (W / bars), (H - h) / 2, Math.max(1.5, W / bars - 1.5), h);
  }
}
const waveObserver = new ResizeObserver(() => { if (lastWave) drawWave(lastWave); });
waveObserver.observe($("waveCanvas"));

function fileRow(item, onPlay) {
  const li = document.createElement("li");
  const info = document.createElement("div");
  const t = document.createElement("div"); t.className = "t"; t.textContent = item.text;
  const s = document.createElement("div"); s.className = "s note"; s.textContent = `${item.voice} · ${fmtTime(item.secs)} · ${item.file.split(".").pop().toUpperCase()}`;
  info.append(t, s);
  const a = document.createElement("div"); a.className = "a";
  const play = document.createElement("button"); play.type = "button"; play.textContent = "▶";
  play.setAttribute("aria-label", "Play " + item.file);
  play.addEventListener("click", onPlay);
  const dl = document.createElement("a"); dl.className = "btn"; dl.href = item.url; dl.download = item.file; dl.textContent = "Download";
  a.append(play, dl);
  li.append(info, a);
  return li;
}
function renderHistory() {
  $("histCard").hidden = history.length < 1;
  const ol = $("history");
  ol.textContent = "";
  history.forEach(h => ol.append(fileRow(h, () => {
    $("player").src = h.url; $("download").href = h.url; $("download").download = h.file;
    $("player").play().catch(() => {});
  })));
}

/* ---------- Batch (Pro) ---------- */
let batchFiles = [];
const batchAudio = new Audio();
batchAudio.setAttribute("playsinline", "");
$("batchGo").addEventListener("click", async () => {
  if (!isPaid()) return needPaid("Batch generation is part of every paid plan: write many scripts and get one file for each, plus a ZIP of all of them.");
  if (busy) return toast("Please wait, a voice is still being generated.");
  const v = currentVoice();
  const scripts = $("batchText").value.split(/^\s*-{3,}\s*$/m).map(x => x.trim()).filter(x => sentences(x.replace(/\[pause[^\]]*\]/gi, " ")).length);
  if (!scripts.length) { $("batchStatus").textContent = "Add at least one script."; return; }
  if (!voiceAllowed(v)) return needPaid(`${v.name} is a premium voice.`);
  const cost = scripts.reduce((n, x) => n + spokenLen(x), 0);
  if (bal && cost > bal.left) return needCredits(cost);
  lockUI(true);
  $("batchStatus").textContent = `Checking your credits (${fmtN(cost)} needed)…`;
  const spendId = await spendCredits(cost);
  if (!spendId) { $("batchStatus").textContent = ""; lockUI(false); return; }
  batchFiles.forEach(f => URL.revokeObjectURL(f.url));
  batchFiles = [];
  $("batchList").textContent = "";
  $("batchZip").disabled = true;
  try {
    await loadEngineWithBar(0.35);
    for (let i = 0; i < scripts.length; i++) {
      const all = await render(scripts[i], v, (d, t) => { $("batchStatus").textContent = `Script ${i + 1} of ${scripts.length}: sentence ${d + 1} of ${t}`; });
      const { blob, ext } = await encode(all);
      const item = { url: URL.createObjectURL(blob), blob, file: `${String(i + 1).padStart(2, "0")}-${fileName(v, scripts[i], ext)}`, voice: v.name, secs: all.length / RATE, text: scripts[i] };
      batchFiles.push(item);
      $("batchList").append(fileRow(item, () => { batchAudio.src = item.url; batchAudio.play().catch(() => {}); }));
    }
    $("batchStatus").textContent = `${scripts.length} file${scripts.length > 1 ? "s" : ""} ready.`;
    $("batchZip").disabled = false;
    setProg(1, "Batch finished.");
  } catch (err) {
    console.error(err);
    $("batchStatus").textContent = "Something went wrong: " + err.message + " Your credits were returned.";
    refundCredits(spendId);
  } finally { lockUI(false); }
});
$("batchZip").addEventListener("click", async () => {
  if (!batchFiles.length) return;
  $("batchZip").disabled = true;
  try {
    if (!window.JSZip) await loadScript("https://cdn.jsdelivr.net/npm/jszip@3.10.1/dist/jszip.min.js");
    const zip = new window.JSZip();
    batchFiles.forEach(f => zip.file(f.file, f.blob));
    const blob = await zip.generateAsync({ type: "blob" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob); a.download = "voxover-batch.zip";
    document.body.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 60000);
  } catch (err) { toast("ZIP failed: " + err.message); }
  finally { $("batchZip").disabled = false; }
});

/* ---------- Voice previews ---------- */
const previewCache = new Map();
const previewAudio = new Audio();
previewAudio.setAttribute("playsinline", "");
// iPhone Safari only lets a page play sound right after a tap. Generation takes a few seconds,
// so "unlock" the player during the tap with a tiny silent clip, then reuse it when the voice is ready.
const SILENT = URL.createObjectURL(toWav(new Float32Array(240)));
function unlockAudio(el) {
  if (el.dataset.unlocked) return;
  el.dataset.unlocked = "1";
  el.src = SILENT;
  const p = el.play();
  if (p && p.catch) p.catch(() => {});
}
let previewBusy = null;
async function preview(v, btn) {
  if (previewBusy) return toast("One preview at a time, please.");
  unlockAudio(previewAudio);
  const key = JSON.stringify(v.mix);
  const label = btn ? btn.textContent : "";
  try {
    if (!previewCache.has(key)) {
      if (busy) return toast("Wait for the voiceover to finish first.");
      previewBusy = key;
      if (btn) { btn.disabled = true; btn.textContent = engineReady ? "…" : "Loading"; }
      if (!engineReady) toast("Loading the voice model for the first time (about 90 MB)…");
      const lang = LANG_BY_CODE[[...v.mix].sort((a, b) => b[1] - a[1])[0][0][0]];
      const hello = lang && lang.hello ? lang.hello(v.name) : `Hi, I'm ${v.name}. This is how I sound in Voxover.`;
      const audio = await synth(hello, v.mix, 1);
      previewCache.set(key, URL.createObjectURL(toWav(audio)));
    }
    previewAudio.src = previewCache.get(key);
    try { await previewAudio.play(); }
    catch (e) { toast("Your browser blocked playback. Tap ▶ Listen again to hear it."); }
  } catch (err) {
    console.error(err);
    toast("Preview failed: " + err.message);
  } finally {
    previewBusy = null;
    if (btn) { btn.disabled = false; btn.textContent = label; }
  }
}
$("selPreview").addEventListener("click", e => preview(currentVoice(), e.currentTarget));

/* ---------- Voice library ---------- */
const esc = t => String(t).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
function matches(v) {
  const f = state.filter, q = f.q.trim().toLowerCase();
  if (f.gender !== "all" && v.gender !== f.gender) return false;
  if (f.accent !== "all" && v.accent !== f.accent) return false;
  if (f.type !== "all" && v.type !== f.type) return false;
  if (f.fav && !state.favs.has(v.id)) return false;
  if (q && !`${v.name} ${v.gender} ${langText(v)} ${v.type} ${v.recipe}`.toLowerCase().includes(q)) return false;
  return true;
}
function card(v) {
  const locked = !voiceAllowed(v), on = v.id === state.voice;
  const tag = v.top ? `<span class="tag top">Top pick</span><span class="tag">Free</span>`
    : v.type === "Original" ? `<span class="tag">Free</span>`
    : v.type === "Mine" ? `<span class="tag top">My voice</span>` : `<span class="tag">Blend</span>`;
  const proTag = v.type !== "Original" && !isPaid() ? `<span class="pro-tag">PREMIUM</span>` : "";
  const mineBtns = v.type === "Mine" ? `<button data-act="export" aria-label="Export ${esc(v.name)}">Export</button><button data-act="delete" aria-label="Delete ${esc(v.name)}">Delete</button>` : "";
  return `
    <article class="vc ${v.gender}${on ? " on" : ""}" data-id="${esc(v.id)}">
      <div class="hd">
        <div class="av">${esc(v.name[0])}</div>
        <div><div class="nm">${esc(v.name)}${proTag}</div><div class="note">${v.gender} · ${esc(langLabel(v))}</div></div>
        <button class="fav" data-act="fav" aria-pressed="${state.favs.has(v.id)}" aria-label="Favorite ${esc(v.name)}">♥</button>
      </div>
      <div class="tags">${tag}</div>
      <div class="rc">${esc(v.recipe)}</div>
      <div class="ac">
        <button data-act="preview" aria-label="Preview ${esc(v.name)}">▶ Listen</button>
        <button class="use${on ? " mint" : ""}" data-act="use">${on ? "Selected" : locked ? "Unlock" : "Use"}</button>
      </div>
      ${mineBtns ? `<div class="ac">${mineBtns}</div>` : ""}
    </article>`;
}
// Voices are shown in groups (by accent and gender, then blends) instead of one long list
const WORLD_LANGS = LANGS.filter(l => l.beta);
const GROUP_ORDER = ["My voices", "🇺🇸 English (US) · Female", "🇺🇸 English (US) · Male", "🇬🇧 English (UK) · Female", "🇬🇧 English (UK) · Male",
  ...WORLD_LANGS.map(l => `${l.flag} ${l.label}`), "English blends · Female", "English blends · Male"];
const groupOf = v => {
  if (v.type === "Mine") return "My voices";
  if (v.type === "Blend") return `English blends · ${v.gender}`;
  const l = LANG_BY_ACCENT[v.accent];
  return l.beta ? `${l.flag} ${l.label}` : `${l.flag} ${l.label} · ${v.gender}`;
};
const groupBadge = name => name === "My voices" ? "" : name.includes("blends") ? (isPaid() ? "" : "Premium")
  : WORLD_LANGS.some(l => name.endsWith(l.label)) ? "Free · Beta" : "Free";
function grouped(list) {
  const m = new Map(GROUP_ORDER.map(g => [g, []]));
  list.forEach(v => m.get(groupOf(v)).push(v));
  return [...m].filter(([, items]) => items.length);
}
function renderGrid() {
  const list = allVoices().filter(matches);
  $("vCount").textContent = `Showing ${list.length} of ${allVoices().length} voices${isPaid() ? "" : ` · ${FREE_COUNT} free`}`;
  $("grid").innerHTML = list.length
    ? grouped(list).map(([g, items]) => `<h3 class="g-hd">${esc(g)} <span class="note">${items.length}${groupBadge(g) ? " · " + groupBadge(g) : ""}</span></h3>${items.map(card).join("")}`).join("")
    : `<div class="empty">No voices match these filters.</div>`;
  const mine = state.mine.map(mineVoice);
  $("myGrid").innerHTML = mine.length ? mine.map(card).join("") : `<div class="empty">Your saved voices will appear here.</div>`;
}
function onCardClick(e) {
  const b = e.target.closest("button[data-act]");
  if (!b) return;
  const id = b.closest(".vc").dataset.id, v = voiceById(id);
  if (!v) return;
  const act = b.dataset.act;
  if (act === "preview") preview(v, b);
  if (act === "use") selectVoice(id, true);
  if (act === "fav") {
    state.favs.has(id) ? state.favs.delete(id) : state.favs.add(id);
    persist();
    renderGrid();
    renderQuick();
  }
  if (act === "delete") {
    state.mine = state.mine.filter(m => m.id !== id);
    if (state.voice === id) state.voice = "af_heart";
    persist(); renderAll(); toast(`${v.name} deleted`);
  }
  if (act === "export") {
    const blob = new Blob([JSON.stringify({ app: "voxover", name: v.name, mix: v.mix }, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = v.name.replace(/[^\p{L}\p{N} -]/gu, "").trim().replace(/\s+/g, "-") + ".voice.json";
    document.body.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 30000);
  }
}
$("grid").addEventListener("click", onCardClick);
$("myGrid").addEventListener("click", onCardClick);
function selectVoice(id, jump) {
  const v = voiceById(id);
  if (!voiceAllowed(v)) return needPaid(`${v.name} is a premium voice. Every paid plan unlocks all ${VOICES.length} voices and your own saved voices.`);
  state.voice = id;
  state.recent = [id, ...state.recent.filter(x => x !== id)].slice(0, 6);
  persist();
  renderSelected();
  renderGrid();
  toast(`${v.name} selected`);
  if (jump) $("studio").scrollIntoView({ behavior: "smooth" });
  return true;
}
$("q").addEventListener("input", e => { state.filter.q = e.target.value; renderGrid(); });
$("fGender").addEventListener("click", e => {
  const b = e.target.closest("button[data-v]");
  if (!b) return;
  state.filter.gender = b.dataset.v;
  $("fGender").querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === b));
  renderGrid();
});
$("fAccent").addEventListener("change", e => { state.filter.accent = e.target.value; renderGrid(); });
$("fType").addEventListener("change", e => { state.filter.type = e.target.value; renderGrid(); });
$("fFav").addEventListener("click", e => {
  state.filter.fav = !state.filter.fav;
  e.currentTarget.setAttribute("aria-pressed", state.filter.fav);
  e.currentTarget.classList.toggle("mint", state.filter.fav);
  renderGrid();
});

/* ---------- Voice picker (opens from the studio, no scrolling away) ---------- */
const picker = $("picker");
const pk = { tab: "all", gender: null, accent: null, q: "" };
function pkMatches(v) {
  if (pk.tab === "free" && v.type !== "Original") return false;
  if (pk.tab === "pro" && v.type !== "Blend") return false;
  if (pk.tab === "fav" && !state.favs.has(v.id)) return false;
  if (pk.gender && v.gender !== pk.gender) return false;
  if (pk.accent && v.accent !== pk.accent) return false;
  const q = pk.q.trim().toLowerCase();
  if (q && !`${v.name} ${v.gender} ${langText(v)} ${v.type} ${v.recipe}`.toLowerCase().includes(q)) return false;
  return true;
}
function pkRow(v) {
  const locked = !voiceAllowed(v), on = v.id === state.voice;
  const l = LANG_BY_ACCENT[v.accent];
  const sub = v.type === "Original"
    ? `${v.top ? "Top pick · " : ""}${l.flag} ${l.label} · ${v.gender.toLowerCase()}${l.beta ? " · Beta" : ""}`
    : `${langLabel(v)} · ${v.recipe}`;
  return `<div class="pk-row ${v.gender}${on ? " on" : ""}${locked ? " locked" : ""}" data-id="${esc(v.id)}">
    <button type="button" class="pk-main" data-act="pick" aria-label="${on ? "Selected: " : "Use "}${esc(v.name)}${locked ? " (premium)" : ""}">
      <span class="av" aria-hidden="true">${esc(v.name[0])}</span>
      <span class="pk-txt"><span class="nm">${esc(v.name)}${locked ? `<span class="pk-lock">PREMIUM</span>` : ""}</span><span class="note">${esc(sub)}</span></span>
      ${on ? `<span class="pk-check" aria-hidden="true">✓</span>` : ""}
    </button>
    <button type="button" class="fav" data-act="fav" aria-pressed="${state.favs.has(v.id)}" aria-label="Save ${esc(v.name)}">♥</button>
    <button type="button" class="pk-play" data-act="preview" aria-label="Listen to ${esc(v.name)}">▶</button>
  </div>`;
}
function renderPicker() {
  if (!picker.open) return;
  const sections = [];
  if (pk.tab === "all" && !pk.q.trim() && !pk.gender && !pk.accent) {
    const rec = state.recent.map(voiceById).filter(v => v && voiceAllowed(v)).slice(0, 4);
    if (rec.length) sections.push(["Recently used", "", rec]);
  }
  grouped(allVoices().filter(pkMatches)).forEach(([g, items]) => sections.push([g, groupBadge(g), items]));
  $("pkList").innerHTML = sections.length
    ? sections.map(([g, badge, items]) => `<div class="pk-group"><span>${esc(g)}</span><span>${items.length}${badge ? " · " + badge : ""}</span></div>${items.map(pkRow).join("")}`).join("")
    : `<div class="empty" style="margin:16px 8px">${pk.tab === "fav" && !state.favs.size ? "Tap ♥ on any voice to keep it here." : "No voices match. Try another filter."}</div>`;
}
function openPicker() {
  try { picker.showModal(); } catch (e) { $("voices").scrollIntoView({ behavior: "smooth" }); return; }
  renderPicker();
  const on = $("pkList").querySelector(".pk-row.on");
  if (on && !state.recent.length) on.scrollIntoView({ block: "center" });
}
$("openPicker").addEventListener("click", openPicker);
$("pkClose").addEventListener("click", () => picker.close());
picker.addEventListener("click", e => { if (e.target === picker) picker.close(); });
$("upGo").addEventListener("click", () => { if (picker.open) picker.close(); });
$("pkQ").addEventListener("input", e => { pk.q = e.target.value; renderPicker(); });
$("pkTabs").addEventListener("click", e => {
  const b = e.target.closest("button[data-v]");
  if (!b) return;
  pk.tab = b.dataset.v;
  $("pkTabs").querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === b));
  $("pkList").scrollTop = 0;
  renderPicker();
});
$("pkLangs").innerHTML = `<button type="button" data-k="accent" data-v="" aria-pressed="true">🌐 All</button>` +
  [...LANGS, { accent: "Transatlantic", short: "Mixed English", flag: "🌍" }]
    .map(l => `<button type="button" data-k="accent" data-v="${l.accent}" aria-pressed="false">${l.flag} ${l.short}</button>`).join("");
$("fAccent").innerHTML = `<option value="all">All languages</option>` +
  LANGS.map(l => `<option value="${l.accent}">${l.flag} ${l.label}</option>`).join("") + `<option value="Transatlantic">🌍 Mixed English (blends)</option>`;
function onChip(e) {
  const b = e.target.closest("button[data-k]");
  if (!b) return;
  const k = b.dataset.k, v = (pk[k] === b.dataset.v ? null : b.dataset.v) || null;
  pk[k] = v;
  e.currentTarget.querySelectorAll(`button[data-k="${k}"]`).forEach(x => x.setAttribute("aria-pressed", x.dataset.v === (v || "")));
  $("pkList").scrollTop = 0;
  renderPicker();
}
$("pkChips").addEventListener("click", onChip);
$("pkLangs").addEventListener("click", onChip);
$("pkList").addEventListener("click", e => {
  const b = e.target.closest("button[data-act]");
  if (!b) return;
  const id = b.closest(".pk-row").dataset.id, v = voiceById(id);
  if (!v) return;
  const act = b.dataset.act;
  if (act === "preview") preview(v, b);
  if (act === "pick") { if (selectVoice(id, false)) picker.close(); }
  if (act === "fav") {
    state.favs.has(id) ? state.favs.delete(id) : state.favs.add(id);
    persist(); renderPicker(); renderGrid(); renderQuick();
  }
});

/* ---------- My voices: creator (Pro) ---------- */
const opts = ORIGINALS.map(([id, n]) => `<option value="${id}">${n} · ${genderOf(id)}, ${accentOf(id)}</option>`).join("");
$("cA").innerHTML = opts; $("cB").innerHTML = opts; $("cC").innerHTML = opts;
$("cA").value = "af_heart"; $("cB").value = "af_nicole"; $("cC").value = "af_bella";
function creatorMix() {
  const raw = [["cA", "cAw"], ["cB", "cBw"], ["cC", "cCw"]].map(([s, w]) => [$(s).value, +$(w).value]).filter(([, w]) => w > 0);
  const merged = {};
  raw.forEach(([id, w]) => { merged[id] = (merged[id] || 0) + w; });
  const total = Object.values(merged).reduce((a, b) => a + b, 0);
  return Object.entries(merged).map(([id, w]) => [id, +(w / total).toFixed(3)]).sort((a, b) => b[1] - a[1]);
}
function updateCreator() {
  ["cAw", "cBw", "cCw"].forEach(id => { $(id + "V").textContent = $(id).value + "%"; });
  const mix = creatorMix();
  $("cRecipe").textContent = mix.length ? "Recipe: " + recipeText(mix) : "Turn up at least one voice.";
}
["cA", "cB", "cC", "cAw", "cBw", "cCw"].forEach(id => $(id).addEventListener("input", updateCreator));
$("cPrev").addEventListener("click", e => {
  const mix = creatorMix();
  if (!mix.length) return toast("Turn up at least one voice.");
  preview({ id: "draft", name: $("cName").value.trim() || "your new voice", mix }, e.currentTarget);
});
function addMine(name, mix) {
  const clean = String(name).trim().slice(0, 32) || "My voice";
  const id = "mine_" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  state.mine.push({ id, name: clean, mix });
  return id;
}
$("cSave").addEventListener("click", () => {
  if (!isPaid()) return needPaid("Saving your own voices is part of every paid plan. You can still preview any blend for free.");
  const mix = creatorMix();
  if (!mix.length) return toast("Turn up at least one voice.");
  const name = $("cName").value.trim();
  if (!name) { $("cName").focus(); return toast("Give your voice a name."); }
  const id = addMine(name, mix);
  $("cName").value = "";
  state.voice = id;
  persist(); renderAll();
  toast(`${name} saved and selected`);
});
$("importFile").addEventListener("change", async e => {
  const f = e.target.files[0];
  e.target.value = "";
  if (!f) return;
  if (!isPaid()) return needPaid("Importing voices is part of every paid plan.");
  try {
    const d = JSON.parse(await f.text());
    const ids = new Set(ORIGINALS.map(o => o[0]));
    const mix = (d.mix || []).filter(x => Array.isArray(x) && ids.has(x[0]) && +x[1] > 0).map(([id, w]) => [id, +w]).slice(0, 3);
    if (!mix.length) throw new Error("This file does not contain a Voxover voice.");
    addMine(d.name, mix);
    persist(); renderAll();
    toast(`${String(d.name || "Voice").slice(0, 32)} imported`);
  } catch (err) { toast("Import failed: " + err.message); }
});

/* ---------- Start ---------- */
function renderAll() {
  renderPlan();
  renderSelected();
  renderGrid();
  renderPicker();
  renderCredits();
}
if (!voiceAllowed(voiceById(state.voice))) state.voice = "af_heart";
updateCreator();
renderAll();
refreshBalance();
// Pick up credits spent in another tab when the person comes back
document.addEventListener("visibilitychange", () => { if (!document.hidden && !busy) refreshBalance(); });
