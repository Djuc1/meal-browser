import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import Spinner from '../components/Spinner';
import { fetchMeals } from '../api/themealdb';

function MealDetails() {
  const { id } = useParams();
  const [meal, setMeal] = useState(null);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    const fetchMealDetails = async () => {
      setLoading(true);
      setErrorMessage('');
      try {
        const meals = await fetchMeals('/lookup.php', { i: id });
        setMeal(meals[0] || null);
        if (!meals[0]) setErrorMessage('That meal could not be found.');
      } catch (error) {
        setErrorMessage(error.message || 'Failed to fetch meal details.');
      } finally {
        setLoading(false);
      }
    };
    fetchMealDetails();
  }, [id]);

  if (loading) {
    return <Spinner />;
  }

  if (errorMessage) {
    return <p className="error-message" role="alert">{errorMessage}</p>;
  }

  return (
    <article className="details-layout">
      {meal && (
        <>
          {meal.strMealThumb && (
            <img
              src={meal.strMealThumb}
              alt={meal.strMeal}
              className="details-image"
              width="800"
              height="1000"
            />
          )}
          <div>
            <h1 className="details-title">{meal.strMeal}</h1>
            <dl className="details-meta">
              {meal.strCategory && (
                <div>
                  <dt>Category</dt>
                  <dd>{meal.strCategory}</dd>
                </div>
              )}
              {meal.strArea && (
                <div>
                  <dt>Area</dt>
                  <dd>{meal.strArea}</dd>
                </div>
              )}
              {meal.strTags && (
                <div>
                  <dt>Tags</dt>
                  <dd>{meal.strTags}</dd>
                </div>
              )}
            </dl>
            {meal.strInstructions && (
              <section>
                <h2 className="section-heading">Instructions</h2>
                <p className="instructions">{meal.strInstructions}</p>
              </section>
            )}
            <section>
              <h2 className="section-heading">Ingredients</h2>
              <ul className="recipe-list">
                {Array.from({ length: 20 }, (_, i) => i + 1).map((i) => {
                  const ingredient = meal[`strIngredient${i}`]?.trim();
                  const measure = meal[`strMeasure${i}`]?.trim();
                  return ingredient ? (
                    <li key={i}>
                      <span>{ingredient}</span>
                      {measure && <span className="recipe-measure">{measure}</span>}
                    </li>
                  ) : null;
                })}
              </ul>
            </section>
            <div className="details-actions">
              {meal.strYoutube && (
                <a className="primary-button" href={meal.strYoutube} target="_blank" rel="noopener noreferrer">
                  Watch video
                </a>
              )}
              {meal.strSource && (
                <a className="secondary-button" href={meal.strSource} target="_blank" rel="noopener noreferrer">
                  View original recipe
                </a>
              )}
            </div>
          </div>
        </>
      )}
    </article>
  );
}

export default MealDetails;
