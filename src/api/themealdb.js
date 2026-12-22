const API_BASE_URL = import.meta.env.VITE_API_BASE_URL?.replace(/\/$/, '');

export function getApiUrl(path, params = {}) {
  if (!API_BASE_URL) {
    throw new Error(
      'VITE_API_BASE_URL is missing. Copy .env.example to .env and set the API base URL.',
    );
  }

  const url = new URL(`${API_BASE_URL}${path}`);
  Object.entries(params).forEach(([key, value]) => {
    url.searchParams.set(key, value);
  });
  return url.toString();
}

export async function fetchMeals(path, params = {}) {
  const response = await fetch(getApiUrl(path, params));

  if (!response.ok) {
    throw new Error(`The meal service returned ${response.status}.`);
  }

  const data = await response.json();
  return data.meals || [];
}
