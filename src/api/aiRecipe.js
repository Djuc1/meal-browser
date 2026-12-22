const STORAGE_KEY = 'meal-browser:ai-recipes';
const MAX_CACHED_RECIPES = 20;

function readCache() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {};
  } catch {
    return {};
  }
}

function writeCache(cache) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cache));
  } catch {
    // Storage can be unavailable (private mode or full quota); caching is optional.
  }
}

export function cacheAiRecipe(meal) {
  if (!meal?.idMeal) return;
  const cache = readCache();
  cache[meal.idMeal] = meal;
  const keys = Object.keys(cache);
  while (keys.length > MAX_CACHED_RECIPES) {
    delete cache[keys.shift()];
  }
  writeCache(cache);
}

export function getCachedAiRecipe(id) {
  if (!id) return null;
  const cache = readCache();
  return cache[id] || null;
}

export async function fetchAiRecipe(query) {
  let response;

  try {
    response = await fetch('/api/ai-recipe', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ query }),
    });
  } catch {
    throw new Error('Could not reach the AI recipe service. Start the app with "npm run dev" and try again.');
  }

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    if (response.status === 404) {
      throw new Error('Recipe lookup is not available on this deployment yet.');
    }
    throw new Error(data.error || `The AI recipe service returned ${response.status}.`);
  }

  if (!data.meal) {
    throw new Error('The AI recipe service returned an empty recipe.');
  }

  cacheAiRecipe(data.meal);
  return data.meal;
}
