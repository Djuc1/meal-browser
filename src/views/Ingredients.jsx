import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Spinner from '../components/Spinner';
import { fetchMeals } from '../api/themealdb';

function Ingredients() {
  const [ingredients, setIngredients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    const fetchIngredients = async () => {
      setErrorMessage('');
      try {
        setIngredients(await fetchMeals('/list.php', { i: 'list' }));
      } catch (error) {
        setErrorMessage(error.message || 'Failed to fetch ingredients.');
      } finally {
        setLoading(false);
      }
    };
    fetchIngredients();
  }, []);

  return (
    <div>
      <h1 className="page-heading">Ingredients</h1>
      {errorMessage && <p className="error-message" role="alert">{errorMessage}</p>}
      {loading ? (
        <Spinner />
      ) : (
        <div className="ingredient-grid">
          {ingredients.map((ingredient) => (
            <Link
              key={ingredient.idIngredient}
              to={`/ingredient/${encodeURIComponent(ingredient.strIngredient)}`}
              className="ingredient-link"
            >
              {ingredient.strIngredient}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

export default Ingredients;
