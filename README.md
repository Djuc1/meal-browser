# Meal Search

A responsive React meal browser powered by TheMealDB, with an AI fallback for
Nigerian and local dishes that TheMealDB does not cover.

## Setup

1. Install dependencies:
   `npm install`
2. Copy `.env.example` to `.env`.
3. Start the app:
   `npm run dev`

The app runs at `http://localhost:3000`.

## AI recipes for Nigerian & local dishes

TheMealDB has very limited coverage of Nigerian delicacies and soups. When a
search returns no database match, the app automatically asks an open-source AI
model for a structured recipe and shows it as an **AI recipe**. There is no
extra toggle in the UI.

In local development, AI calls go through a small server-side handler in
`server/aiRecipe.js`, wired into Vite's dev and preview servers at
`POST /api/ai-recipe`. On Netlify, the same handler runs as a Netlify Function
in `netlify/functions/ai-recipe.js`, mapped by `netlify.toml`. This keeps API
keys out of the browser bundle. AI recipes are labelled as AI-generated and
cached in `localStorage` so their detail pages keep working after a refresh.

### Local development with Ollama (free, no API key)

1. Install Ollama from https://ollama.com and make sure it is running.
2. Pull a small instruction-following model:
   `ollama pull llama3.2`
3. Leave `AI_PROVIDER` unset (or set `AI_PROVIDER=ollama`) in `.env`.
4. Run `npm run dev` and search for a dish such as "Egusi soup".

You can use another local model by setting `OLLAMA_MODEL` (for example
`qwen2.5:3b` on a CPU-only machine, or `qwen2.5:7b` for better recipe quality
on a more capable machine). Larger models can take several minutes per recipe
without a GPU; if that happens, try a smaller model or use OpenRouter below.

### OpenRouter (free hosted open-source models)

1. Create an API key at https://openrouter.ai/keys.
2. Add these to `.env` (for local dev):
   ```
   OPENROUTER_API_KEY=your_openrouter_key_here
   OPENROUTER_MODEL=google/gemma-4-31b-it:free
   ```
   The provider switches to OpenRouter automatically when the key is present.
   Setting `AI_PROVIDER=openrouter` explicitly also works.
3. Run `npm run dev`.

Free `:free` model IDs on OpenRouter change over time. The default is
`google/gemma-4-31b-it:free`; if that model becomes unavailable, pick another
free open-source model from https://openrouter.ai/models and set
`OPENROUTER_MODEL`.

> Never prefix AI keys with `VITE_`. Variables prefixed with `VITE_` are
> embedded in the browser bundle and would be exposed to visitors.

## Deploying on Netlify

`netlify.toml` configures the build, the Netlify Function route for
`/api/ai-recipe`, and the SPA redirect so page refreshes keep working. Because
a deployed site cannot reach Ollama on your computer, configure the hosted
model in Netlify:

1. In Netlify, open **Site configuration → Environment variables**.
2. Add `OPENROUTER_API_KEY` with your free OpenRouter key.
3. Optionally add `OPENROUTER_MODEL` to override the default
   `google/gemma-4-31b-it:free`.
4. Trigger a new deploy (for example, push a commit or use **Deploys → Trigger
   deploy**) so the function picks up the new environment variables.

AI recipes are generated automatically, so review quantities and allergens and
ensure meat, fish, and eggs are cooked thoroughly.

## Commands

- `npm run dev` starts the development server.
- `npm run build` creates a production build.
- `npm run lint` checks source files.
- `npm run preview` serves the production build.
