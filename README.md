# Voice Studio

Free, unlimited English text-to-speech in the browser. 100 voices (28 original Kokoro voices + 72 blends), voice previews, a voice mixer, pause markers like `[pause 1]`, and WAV download.

Live: https://salihbalci0061-arch.github.io/voice-studio/

- `index.html` – the website
- `app.js` – studio, voice library, mixer, WAV export
- `worker.js` – speech engine (Kokoro-82M via [kokoro-js](https://www.npmjs.com/package/kokoro-js)) running in a background thread

The Kokoro-82M model is Apache 2.0 licensed. The model (~90 MB) downloads once on first use and is cached by the browser.
