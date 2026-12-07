# Voxover

Free AI voiceover in the browser: 113 voices in 6 languages (41 original Kokoro voices + 72 English blends), voice previews, a voice mixer, pause markers like `[pause 1]`, and WAV/MP3 download.

Live: https://voice-studio.slhxbl.workers.dev/

- `index.html` – the website
- `app.js` – studio, voice picker and library, mixer, credits, WAV/MP3 export
- `worker.js` – speech engine (Kokoro-82M via [kokoro-js](https://www.npmjs.com/package/kokoro-js), plus espeak-ng phonemes for non-English voices) running in a background thread
- `server.js` – Cloudflare Worker: serves the site and the credit API (balances in Workers KV)
- `config.js` – plans, prices, credits and Gumroad settings (used by both the site and the server)
- `wrangler.jsonc` – Cloudflare settings (Worker name `voxover`, which must match the Worker name in Cloudflare, and KV binding `CREDITS`)

## Credits

1 credit = 1 character of script. Everyone gets 1,000 free credits every month (per browser, and at most 5,000 per internet connection). Paid monthly plans: Starter $4.90 / 10,000, Creator $9.90 / 30,000, Pro $25.90 / 100,000, Studio $89.90 / 500,000, Business $159.90 / 1,000,000. Balances reset on the 1st of each month (UTC).

Setup:

1. On Gumroad, create one **membership** product (monthly) with five tiers named exactly Starter, Creator, Pro, Studio and Business, at the prices above, and turn on **Generate a unique license key per sale**.
2. Put the product ID in `gumroadProductId` and the product link in `gumroadUrl` in `config.js`, then push.
3. Cloudflare deploys the Worker and creates the KV namespace for `CREDITS` automatically on the first deploy.

Note: speech is generated on the user's device, so the credit check is a gate in the page, not a hard lock. It stops normal users; someone who edits the page's code could get around it.

The Kokoro-82M model is Apache 2.0 licensed. The model (~90 MB) downloads once on first use and is cached by the browser.
