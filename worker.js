// Voxover speech engine: runs Kokoro-82M in a background thread so the page stays responsive.
import { KokoroTTS } from "https://cdn.jsdelivr.net/npm/kokoro-js@1.2.1/dist/kokoro.web.js";

const MODEL = "onnx-community/Kokoro-82M-v1.0-ONNX";
const VOICE_URL = "https://huggingface.co/onnx-community/Kokoro-82M-v1.0-ONNX/resolve/main/voices/";
const DIM = 256;
// kokoro-js only phonemizes English, so other languages go through espeak-ng (the same phonemizer
// Kokoro was trained with for these languages) and are fed to the model directly.
const PHONEMIZER = "https://cdn.jsdelivr.net/npm/phonemizer@1.2.1/dist/phonemizer.js";
const ESPEAK = { e: "es", f: "fr-fr", h: "hi", i: "it", p: "pt-br" };
const PUNCT = /(\s*[;:,.!?¡¿—…"«»“”()\[\]{}।]+\s*)+/g;
let espeakMod = null;
async function phonemesFor(text, lang) {
  if (!espeakMod) espeakMod = import(PHONEMIZER).catch(e => { espeakMod = null; throw e; });
  const { phonemize } = await espeakMod;
  // espeak drops punctuation, so phonemize the words between punctuation and keep the marks (as kokoro-js does)
  const parts = [];
  let last = 0;
  for (const m of text.matchAll(PUNCT)) {
    if (m.index > last) parts.push({ t: text.slice(last, m.index) });
    parts.push({ p: m[0].replace(/।/g, ".") });
    last = m.index + m[0].length;
  }
  if (last < text.length) parts.push({ t: text.slice(last) });
  const out = await Promise.all(parts.map(async x => x.p != null ? x.p : (await phonemize(x.t, ESPEAK[lang])).join(" ")));
  return out.join("")
    .replace(/\^/g, "").replace(/-/g, "").replace(/ʲ/g, "j").replace(/r/g, "ɹ")
    .replace(/x/g, "k").replace(/ɬ/g, "l").replace(/ɚ/g, "əɹ")
    .replace(/\s+/g, " ").trim();
}

let tts = null;
let loading = null;
const voiceCache = new Map();

function voiceData(id) {
  if (!voiceCache.has(id)) {
    voiceCache.set(id, (async () => {
      const r = await fetch(VOICE_URL + id + ".bin");
      if (!r.ok) throw new Error("Voice file " + id + " could not be downloaded (" + r.status + ")");
      return new Float32Array(await r.arrayBuffer());
    })().catch(e => { voiceCache.delete(id); throw e; }));
  }
  return voiceCache.get(id);
}

async function load() {
  if (tts) return tts;
  if (loading) return loading;
  loading = (async () => {
    let gpu = false;
    try { gpu = !!(self.navigator.gpu && await self.navigator.gpu.requestAdapter()); } catch (e) { gpu = false; }
    const files = {};
    const progress_callback = p => {
      if (p.status === "progress" && p.total) {
        files[p.file] = [p.loaded, p.total];
        let l = 0, t = 0;
        for (const k in files) { l += files[k][0]; t += files[k][1]; }
        postMessage({ type: "progress", loaded: l, total: t });
      }
    };
    let device = gpu ? "webgpu" : "wasm";
    try {
      tts = await KokoroTTS.from_pretrained(MODEL, { dtype: gpu ? "fp32" : "q8", device, progress_callback });
    } catch (e) {
      if (!gpu) throw e;
      device = "wasm";
      tts = await KokoroTTS.from_pretrained(MODEL, { dtype: "q8", device, progress_callback });
    }
    postMessage({ type: "ready", device });
    return tts;
  })();
  try { return await loading; } catch (e) { loading = null; throw e; }
}

// Runs the model on token ids with a style averaged from one or more voice files
async function runIds(m, input_ids, mix, datas, sp) {
  const n = Math.min(Math.max(input_ids.dims.at(-1) - 2, 0), 509);
  const off = n * DIM;
  const total = mix.reduce((s, [, w]) => s + w, 0);
  const style = new Float32Array(DIM);
  mix.forEach(([, w], k) => {
    const d = datas[k];
    for (let i = 0; i < DIM; i++) style[i] += d[off + i] * w / total;
  });
  const T = input_ids.constructor;
  const { waveform } = await m.model({
    input_ids,
    style: new T("float32", style, [1, DIM]),
    speed: new T("float32", [sp], [1]),
  });
  return waveform.data;
}

// mix: [[voiceId, weight], ...] sorted by weight, the first voice decides the language and accent
async function synth(text, mix, speed) {
  const m = await load();
  const lang = mix[0][0][0];
  if (ESPEAK[lang]) {
    if (typeof m.tokenizer !== "function") throw new Error("This language is not supported by the voice engine yet.");
    const [ps, datas] = await Promise.all([phonemesFor(text, lang), Promise.all(mix.map(([id]) => voiceData(id)))]);
    if (!ps) return new Float32Array(0);
    const { input_ids } = m.tokenizer(ps, { truncation: true });
    return await runIds(m, input_ids, mix, datas, speed);
  }
  if (mix.length === 1) {
    const a = await m.generate(text, { voice: mix[0][0], speed });
    return a.audio;
  }
  const datas = await Promise.all(mix.map(([id]) => voiceData(id)));
  // Blend the style vectors of several voices into a new voice
  m.generate_from_ids = async (input_ids, { speed: sp = 1 } = {}) => ({ audio: await runIds(m, input_ids, mix, datas, sp) });
  try {
    const a = await m.generate(text, { voice: mix[0][0], speed });
    return a.audio;
  } finally {
    delete m.generate_from_ids;
  }
}

let queue = Promise.resolve();
self.onmessage = e => {
  const d = e.data;
  if (d.type === "load") {
    load().catch(err => postMessage({ type: "error", message: String((err && err.message) || err) }));
    return;
  }
  if (d.type === "generate") {
    queue = queue.then(async () => {
      try {
        const audio = await synth(d.text, d.mix, d.speed);
        const copy = new Float32Array(audio);
        postMessage({ type: "audio", id: d.id, audio: copy }, [copy.buffer]);
      } catch (err) {
        postMessage({ type: "error", id: d.id, message: String((err && err.message) || err) });
      }
    });
  }
};
