// Voice Studio UI
const $ = id => document.getElementById(id);

/* ---------- Voices: 28 originals + 72 blends = 100 ---------- */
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

const NAME = Object.fromEntries(ORIGINALS.map(([id, n]) => [id, n]));
const accentOf = id => id[0] === "a" ? "American" : "British";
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
  ...BLENDS.trim().split("\n").map((line, i) => {
    const [name, r] = line.split("|");
    const mix = r.split(",").map(p => { const [id, w] = p.split(":"); return [id, +w]; });
    const accents = new Set(mix.map(([id]) => accentOf(id)));
    return { id: "blend_" + name.toLowerCase(), name, type: "Blend", gender: genderOf(mix[0][0]),
      accent: accents.size > 1 ? "Transatlantic" : accentOf(mix[0][0]), mix };
  })
];
VOICES.forEach(v => { v.recipe = v.type === "Original" ? `Original voice · grade ${v.grade}` : recipeText(v.mix); });

/* ---------- Saved settings ---------- */
const KEY = "voiceStudio.v2";
let saved = {};
try { saved = JSON.parse(localStorage.getItem(KEY) || "{}"); } catch (e) { saved = {}; }
const state = {
  voice: saved.voice || "af_heart",
  favs: new Set(saved.favs || []),
  custom: saved.custom || null,
  filter: { q: "", gender: "all", accent: "all", type: "all", fav: false }
};
const persist = () => {
  try {
    localStorage.setItem(KEY, JSON.stringify({
      voice: state.voice, favs: [...state.favs], custom: state.custom,
      script: $("script").value, speed: $("speed").value, gap: $("gap").value
    }));
  } catch (e) { /* storage unavailable */ }
};
const customVoice = () => {
  if (!state.custom) return null;
  const lead = [...state.custom].sort((a, b) => b[1] - a[1])[0][0];
  const accents = new Set(state.custom.map(([id]) => accentOf(id)));
  return { id: "custom", name: "Custom mix", type: "Blend", gender: genderOf(lead),
    accent: accents.size > 1 ? "Transatlantic" : accentOf(lead), mix: state.custom, recipe: recipeText(state.custom) };
};
const voiceById = id => id === "custom" ? customVoice() : VOICES.find(v => v.id === id);
const currentVoice = () => voiceById(state.voice) || VOICES[0];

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
  const list = t.replace(/\s+/g, " ").trim().match(/[^.!?…]+[.!?…]+["'’”)\]]*|[^.!?…]+$/g) || [];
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

/* ---------- Studio ---------- */
const TEMPLATES = {
  "Shorts hook": "What if AI took over the world overnight? You wake up, grab your phone, and every screen shows the same message. [pause 0.6] Banks, airports, power grids. All controlled by a single system. But here's the twist: it doesn't want to destroy us. It wants to fix everything.",
  "Cheap vs expensive": "This watch costs twenty dollars. This one costs twenty thousand. [pause 0.5] From across the room, can you tell the difference? Let's find out what the extra money actually buys you.",
  "Crypto update": "Bitcoin just broke a key resistance level, and traders are paying attention. [pause 0.5] Here are three things to watch this week before you make your next move.",
  "Story narration": "The town had been quiet for years. Nobody talked about the lighthouse anymore.\n\nThen, one cold night in November, its light came back on."
};
const script = $("script"), speed = $("speed"), gap = $("gap");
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

function updateMeta() {
  const t = script.value.replace(/\[pause[^\]]*\]/gi, " ");
  const words = (t.match(/[\p{L}\p{N}'’]+/gu) || []).length;
  $("counts").textContent = `${script.value.length.toLocaleString("en-US")} characters · ${words} words`;
  const est = words / 2.6 / +speed.value;
  $("estimate").textContent = words ? `≈ ${fmtTime(est)} of audio` : "";
  $("speedV").textContent = (+speed.value).toFixed(2) + "×";
  $("gapV").textContent = (+gap.value).toFixed(2) + " s";
  persist();
}
[script, speed, gap].forEach(el => el.addEventListener("input", updateMeta));
updateMeta();

function renderSelected() {
  const v = currentVoice();
  $("selAv").textContent = v.name[0];
  $("selAv").style.background = v.gender === "Male" ? "var(--ink)" : "var(--mint)";
  $("selAv").style.color = v.gender === "Male" ? "var(--bg)" : "var(--mintInk)";
  $("selName").textContent = v.name;
  $("selRecipe").textContent = `${v.gender} · ${v.accent} · ${v.recipe}`;
}

const setProg = (p, msg) => {
  $("prog").style.width = Math.round(Math.max(0, Math.min(1, p)) * 100) + "%";
  if (msg) $("status").textContent = msg;
};

let busy = false, lastUrl = null;
const history = [];

async function generate() {
  if (busy) return toast("Please wait, a voice is still being generated.");
  const plan = buildPlan(script.value, +gap.value);
  const total = plan.filter(p => p.text != null).length;
  if (!total) { setProg(0, "Write a script first."); script.focus(); return; }
  const v = currentVoice();
  busy = true;
  $("generate").disabled = true; $("regen").disabled = true;
  const t0 = performance.now();
  const hadEngine = engineReady;
  try {
    if (!engineReady) {
      onLoadProgress = (pct, l, t) => setProg(pct * 0.35, `Downloading voice model: ${(l / 1048576).toFixed(0)} / ${(t / 1048576).toFixed(0)} MB`);
      setProg(0.01, "Starting the voice engine…");
      await ensureEngine();
      onLoadProgress = null;
    }
    const base = hadEngine ? 0 : 0.35;
    const pieces = [];
    let done = 0;
    for (const step of plan) {
      if (step.sil != null) { pieces.push(silence(step.sil)); continue; }
      setProg(base + (1 - base) * (done / total), `Generating sentence ${done + 1} of ${total} with ${v.name}…`);
      pieces.push(await synth(step.text, v.mix, +speed.value));
      done++;
    }
    const all = concat(pieces);
    const blob = toWav(all);
    if (lastUrl && !history.some(h => h.url === lastUrl)) URL.revokeObjectURL(lastUrl);
    lastUrl = URL.createObjectURL(blob);
    const words = script.value.replace(/\[pause[^\]]*\]/gi, "").trim().split(/\s+/).slice(0, 5).join(" ");
    const file = `${v.name}-${words}`.replace(/[^\p{L}\p{N} -]/gu, "").trim().replace(/\s+/g, "-").slice(0, 60) + ".wav";
    const secs = all.length / RATE;
    $("player").src = lastUrl;
    $("download").href = lastUrl;
    $("download").download = file;
    $("resInfo").textContent = `${fmtTime(secs)} · ${(blob.size / 1048576).toFixed(1)} MB · ${v.name}`;
    $("result").classList.add("on");
    drawWave(all);
    history.unshift({ url: lastUrl, file, voice: v.name, secs, text: script.value.trim() });
    if (history.length > 12) { const old = history.pop(); if (old.url !== lastUrl) URL.revokeObjectURL(old.url); }
    renderHistory();
    setProg(1, `Done in ${((performance.now() - t0) / 1000).toFixed(0)} s. Press play or download the WAV.`);
    $("result").scrollIntoView({ behavior: "smooth", block: "nearest" });
  } catch (err) {
    console.error(err);
    setProg(0, "Something went wrong: " + err.message);
    toast("Generation failed. See the message in the studio.");
  } finally {
    busy = false; onLoadProgress = null;
    $("generate").disabled = false; $("regen").disabled = false;
  }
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
  g.fillStyle = getComputedStyle(document.body).getPropertyValue("--go") || "#1fae60";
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

function renderHistory() {
  $("histCard").hidden = history.length < 1;
  const ol = $("history");
  ol.textContent = "";
  history.forEach(h => {
    const li = document.createElement("li");
    const info = document.createElement("div");
    const t = document.createElement("div"); t.className = "t"; t.textContent = h.text;
    const s = document.createElement("div"); s.className = "s"; s.textContent = `${h.voice} · ${fmtTime(h.secs)}`;
    info.append(t, s);
    const a = document.createElement("div"); a.className = "a";
    const play = document.createElement("button"); play.type = "button"; play.textContent = "▶";
    play.setAttribute("aria-label", "Play " + h.file);
    play.addEventListener("click", () => { $("player").src = h.url; $("download").href = h.url; $("download").download = h.file; $("player").play().catch(() => {}); });
    const dl = document.createElement("a"); dl.className = "btn"; dl.href = h.url; dl.download = h.file; dl.textContent = "WAV";
    a.append(play, dl);
    li.append(info, a);
    ol.append(li);
  });
}

/* ---------- Voice previews ---------- */
const previewCache = new Map();
const previewAudio = new Audio();
let previewBusy = null;
async function preview(v, btn) {
  if (previewBusy) return toast("One preview at a time, please.");
  const key = v.id === "custom" ? "custom:" + JSON.stringify(v.mix) : v.id;
  const label = btn ? btn.textContent : "";
  try {
    if (!previewCache.has(key)) {
      if (busy) return toast("Wait for the voiceover to finish first.");
      previewBusy = key;
      if (btn) { btn.disabled = true; btn.textContent = engineReady ? "…" : "Loading"; }
      if (!engineReady) toast("Loading the voice model for the first time (about 90 MB)…");
      const name = v.id === "custom" ? "your custom voice" : v.name;
      const audio = await synth(`Hi, I'm ${name}. This is how I sound in Voice Studio.`, v.mix, 1);
      previewCache.set(key, URL.createObjectURL(toWav(audio)));
    }
    previewAudio.src = previewCache.get(key);
    await previewAudio.play();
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
function matches(v) {
  const f = state.filter, q = f.q.trim().toLowerCase();
  if (f.gender !== "all" && v.gender !== f.gender) return false;
  if (f.accent !== "all" && v.accent !== f.accent) return false;
  if (f.type !== "all" && v.type !== f.type) return false;
  if (f.fav && !state.favs.has(v.id)) return false;
  if (q && !`${v.name} ${v.gender} ${v.accent} ${v.type} ${v.recipe}`.toLowerCase().includes(q)) return false;
  return true;
}
function renderGrid() {
  const list = VOICES.filter(matches);
  $("vCount").textContent = `Showing ${list.length} of ${VOICES.length} voices`;
  $("grid").innerHTML = list.length ? list.map(v => `
    <article class="vc ${v.gender}${v.id === state.voice ? " on" : ""}" data-id="${v.id}">
      <div class="hd">
        <div class="av">${v.name[0]}</div>
        <div><div class="nm">${v.name}</div><div class="note">${v.gender} · ${v.accent}</div></div>
        <button class="fav" data-act="fav" aria-pressed="${state.favs.has(v.id)}" aria-label="Favorite ${v.name}">♥</button>
      </div>
      <div class="tags"><span class="tag${v.top ? " top" : ""}">${v.top ? "Top pick" : v.type}</span>${v.top ? `<span class="tag">Original</span>` : ""}</div>
      <div class="rc">${v.recipe}</div>
      <div class="ac">
        <button data-act="preview" aria-label="Preview ${v.name}">▶ Listen</button>
        <button class="use${v.id === state.voice ? " mint" : ""}" data-act="use">${v.id === state.voice ? "Selected" : "Use"}</button>
      </div>
    </article>`).join("") : `<div class="empty">No voices match these filters.</div>`;
}
$("grid").addEventListener("click", e => {
  const b = e.target.closest("button[data-act]");
  if (!b) return;
  const id = b.closest(".vc").dataset.id, v = voiceById(id);
  if (b.dataset.act === "preview") preview(v, b);
  if (b.dataset.act === "use") selectVoice(id, true);
  if (b.dataset.act === "fav") {
    state.favs.has(id) ? state.favs.delete(id) : state.favs.add(id);
    b.setAttribute("aria-pressed", state.favs.has(id));
    persist();
    if (state.filter.fav) renderGrid();
  }
});
function selectVoice(id, jump) {
  state.voice = id;
  persist();
  renderSelected();
  renderGrid();
  toast(`${currentVoice().name} selected`);
  if (jump) $("studio").scrollIntoView({ behavior: "smooth" });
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

/* ---------- Voice mixer ---------- */
const opts = ORIGINALS.map(([id, n]) => `<option value="${id}">${n} · ${genderOf(id)}, ${accentOf(id)}</option>`).join("");
$("mixA").innerHTML = opts; $("mixB").innerHTML = opts;
if (state.custom) {
  $("mixA").value = state.custom[0][0]; $("mixB").value = state.custom[1][0];
  $("mixW").value = Math.round(state.custom[0][1] * 100);
} else { $("mixA").value = "af_heart"; $("mixB").value = "af_nicole"; }
const mixFromUI = () => {
  const w = +$("mixW").value / 100;
  return [[$("mixA").value, w], [$("mixB").value, +(1 - w).toFixed(2)]];
};
const mixLabel = () => { const w = +$("mixW").value; $("mixWV").textContent = `${w}% A · ${100 - w}% B`; };
$("mixW").addEventListener("input", mixLabel);
mixLabel();
$("mixPrev").addEventListener("click", e => {
  const mix = mixFromUI();
  if (mix[0][0] === mix[1][0]) return toast("Pick two different voices.");
  preview({ id: "custom", name: "Custom mix", mix }, e.currentTarget);
});
$("mixUse").addEventListener("click", () => {
  const mix = mixFromUI();
  if (mix[0][0] === mix[1][0]) return toast("Pick two different voices.");
  state.custom = mix;
  selectVoice("custom", true);
});

/* ---------- Start ---------- */
if (!voiceById(state.voice)) state.voice = "af_heart";
renderSelected();
renderGrid();
