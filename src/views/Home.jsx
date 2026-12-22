import { useEffect, useState } from 'react';
import SearchForm from '../components/SearchForm';
import MealCard from '../components/MealCard';
import Spinner from '../components/Spinner';
import { fetchMeals, getApiUrl } from '../api/themealdb';

const RANDOM_MEALS = 6;

function Home() {
  const [meals, setMeals] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [displayTitle, setDisplayTitle] = useState(`${RANDOM_MEALS} random meals`);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    let ignore = false;

    const loadRandomMeals = async () => {
      setErrorMessage('');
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
    setErrorMessage('');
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
    setErrorMessage('');
    try {
      setMeals(await fetchMeals('/search.php', { s: query }));
    } catch (error) {
      setErrorMessage(error.message || 'Failed to fetch meals.');
    } finally {
      setLoading(false);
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
        <Spinner />
      ) : (
        <section aria-labelledby="meal-results-title">
          <h2 id="meal-results-title" className="section-heading">{displayTitle}</h2>
          {errorMessage && <p className="error-message" role="alert">{errorMessage}</p>}
          <div className="meal-grid">
            {meals.length > 0 ? (
              meals.map((meal) => <MealCard key={meal.idMeal} meal={meal} />)
            ) : (
              <p className="empty-message">No meals found. Try a shorter or different search.</p>
            )}
          </div>
        </section>
      )}
    </div>
  );
}

export default Home;
