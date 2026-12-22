import { useEffect, useState } from 'react';
import SearchForm from '../components/SearchForm';
import MealCard from '../components/MealCard';
import Spinner from '../components/Spinner';
import { fetchMeals, getApiUrl } from '../api/themealdb';
import { fetchAiRecipe } from '../api/aiRecipe';

const RANDOM_MEALS = 6;

function Home() {
  const [meals, setMeals] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [loadingLabel, setLoadingLabel] = useState('');
  const [displayTitle, setDisplayTitle] = useState(`${RANDOM_MEALS} random meals`);
  const [errorMessage, setErrorMessage] = useState('');
  const [aiError, setAiError] = useState('');

  useEffect(() => {
    let ignore = false;

    const loadRandomMeals = async () => {
      setErrorMessage('');
      setAiError('');
      try {
        const promises = Array.from({ length: RANDOM_MEALS }, async () => {
          const response = await fetch(getApiUrl('/random.php'));
          if (!response.ok) {
            throw new Error(`The meal service returned ${response.status}.`);
          }
          const data = await response.json();
          return data.meals?.[0] || null;
        });
        const randomMeals = (await Promise.all(promises)).filter(Boolean);
        if (!ignore) setMeals(randomMeals);
      } catch (error) {
        if (!ignore) setErrorMessage(error.message || 'Failed to fetch meals.');
      } finally {
        if (!ignore) setLoading(false);
      }
    };

    loadRandomMeals();
    return () => {
      ignore = true;
    };
  }, []);

  const fetchRandomMeals = async () => {
    setLoading(true);
    setLoadingLabel('');
    setErrorMessage('');
    setAiError('');
    try {
      const promises = Array.from({ length: RANDOM_MEALS }, async () => {
        const response = await fetch(getApiUrl('/random.php'));
        if (!response.ok) throw new Error(`The meal service returned ${response.status}.`);
        const data = await response.json();
        return data.meals?.[0] || null;
      });
      setMeals((await Promise.all(promises)).filter(Boolean));
    } catch (error) {
      setErrorMessage(error.message || 'Failed to fetch meals.');
    } finally {
      setLoading(false);
    }
  };

  const searchMeals = async (query) => {
    setLoading(true);
    setLoadingLabel('');
    setErrorMessage('');
    setAiError('');
    try {
      let results = await fetchMeals('/search.php', { s: query });

      if (results.length === 0) {
        setLoadingLabel('Looking for a local recipe...');
        try {
          results = [await fetchAiRecipe(query)];
        } catch (aiFailure) {
          setMeals([]);
          setAiError(
            `No meals found for that dish. ${aiFailure.message || 'Recipe lookup is unavailable right now.'}`,
          );
          return;
        }
      }

      setMeals(results);
    } catch (error) {
      setErrorMessage(error.message || 'Failed to fetch meals.');
    } finally {
      setLoading(false);
      setLoadingLabel('');
    }
  };

  const handleSearch = (event) => {
    event.preventDefault();
    const query = search.trim();
    if (!query) {
      fetchRandomMeals();
      setDisplayTitle(`${RANDOM_MEALS} random meals`);
      return;
    }
    searchMeals(query);
    setDisplayTitle(`Meals for “${query}”`);
  };

  return (
    <div>
      <h1 className="page-heading">Find something worth cooking.</h1>
      <SearchForm search={search} setSearch={setSearch} handleSearch={handleSearch} />
      {loading ? (
        <Spinner label={loadingLabel} />
      ) : (
        <section aria-labelledby="meal-results-title">
          <h2 id="meal-results-title" className="section-heading">{displayTitle}</h2>
          {errorMessage && <p className="error-message" role="alert">{errorMessage}</p>}
          {aiError && <p className="status-message" role="status">{aiError}</p>}
          <div className="meal-grid">
            {meals.length > 0 ? (
              meals.map((meal) => <MealCard key={meal.idMeal} meal={meal} />)
            ) : (
              !errorMessage && !aiError && (
                <p className="empty-message">No meals found. Try a shorter or different search.</p>
              )
            )}
          </div>
        </section>
      )}
    </div>
  );
}

export default Home;
