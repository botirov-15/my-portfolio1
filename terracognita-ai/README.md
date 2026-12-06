# TerraCognita AI

An interactive, multilingual geography explorer with a 3D Earth and a server-side Gemini-powered geography assistant.

## Deploy
- Vercel project root directory: `terracognita-ai`
- Framework preset: Other
- No build command; static HTML is served directly.
- Add `GEMINI_API_KEY` in Vercel → Settings → Environment Variables.
- Redeploy after adding the key.

The Gemini key is read only by `api/geography/query.js` and is never sent to the browser.

## Routes
- `/` — responsive orbital geography explorer
- `/api/geography/query` — server-side Gemini geography endpoint

## Notes
The interface works without an API key; the assistant displays a clear setup message until the key is configured.