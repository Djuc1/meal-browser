import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import MealCard from '../components/MealCard';
import Spinner from '../components/Spinner';
import { fetchMeals } from '../api/themealdb';

function IngredientMeals() {
  const { name } = useParams();
  const [meals, setMeals] = useState([]);
  const [errorMessage, setErrorMessage] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMealsByIngredient = async () => {
      try {
        setErrorMessage('');
        setMeals(await fetchMeals('/filter.php', { i: name }));
      } catch (error) {
        setErrorMessage(error.message || 'Failed to fetch meals.');
      } finally {
        setLoading(false);
      }
    };
    fetchMealsByIngredient();
  }, [name]);

  return (
    <div>
      <h1 className="page-heading">Meals with {decodeURIComponent(name)}</h1>
      {loading ? (
        <Spinner />
      ) : (
        <>
          {errorMessage && <p className="error-message" role="alert">{errorMessage}</p>}
          {meals.length === 0 && !errorMessage && (
            <p className="empty-message">No meals found with this ingredient.</p>
          )}
          <div className="meal-grid">
            {meals.map((meal) => (
              <MealCard key={meal.idMeal} meal={meal} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default IngredientMeals;
