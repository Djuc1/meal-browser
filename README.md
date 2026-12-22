# Meal Search

A responsive React meal browser powered by TheMealDB, with an optional AI chef
for Nigerian and local dishes that TheMealDB does not cover.

## Setup

1. Install dependencies:
   `npm install`
2. Copy `.env.example` to `.env`.
3. Start the app:
   `npm run dev`

The app runs at `http://localhost:3000`.

## AI chef for Nigerian & local dishes

TheMealDB has very limited coverage of Nigerian delicacies and soups. When a
search returns no database match, the app asks an open-source AI model for a
structured recipe. You can also tick **Use AI chef for Nigerian & local dishes**
to send every search straight to the model.

AI calls go through a small server-side handler in `server/aiRecipe.js` (wired
into Vite's dev and preview servers at `POST /api/ai-recipe`). This keeps API
keys out of the browser bundle. AI recipes are clearly labelled as
AI-generated and cached in `localStorage` so their detail pages keep working
after a refresh.

Pick one of these providers:

### Option A: Ollama (free, local, no API key)

1. Install Ollama from https://ollama.com and make sure it is running.
2. Pull a small instruction-following model:
   `ollama pull llama3.2`
3. Leave `AI_PROVIDER` unset (or set `AI_PROVIDER=ollama`) in `.env`.
4. Run `npm run dev` and search for a dish such as "Egusi soup".

You can use another local model by setting `OLLAMA_MODEL` (for example
`qwen2.5:3b` on a CPU-only machine, or `qwen2.5:7b` for better recipe quality
on a more capable machine). Larger models can take several minutes per recipe
without a GPU; if that happens, try a smaller model or use Option B.

### Option B: OpenRouter (free hosted open-source models)

1. Create an API key at https://openrouter.ai/keys.
2. Add these to `.env`:
   ```
   AI_PROVIDER=openrouter
   OPENROUTER_API_KEY=your_openrouter_key_here
   OPENROUTER_MODEL=meta-llama/llama-3.3-70b-instruct:free
   ```
3. Run `npm run dev`.

Free `:free` model IDs on OpenRouter change over time. If the configured model
is unavailable, pick another free open-source model from
https://openrouter.ai/models and update `OPENROUTER_MODEL`.

> Never prefix AI keys with `VITE_`. Variables prefixed with `VITE_` are
> embedded in the browser bundle and would be exposed to visitors.

### Production note

The Vite middleware works with `npm run dev` and `npm run preview`. For a
static deployment, move the handler from `server/aiRecipe.js` into a serverless
function (for example Vercel, Netlify, or Cloudflare Workers) exposed at
`/api/ai-recipe`; the client code does not need to change. AI recipes are
generated automatically, so review quantities and allergens and ensure meat,
fish, and eggs are cooked thoroughly.

## Commands

- `npm run dev` starts the development server.
- `npm run build` creates a production build.
- `npm run lint` checks source files.
- `npm run preview` serves the production build.
