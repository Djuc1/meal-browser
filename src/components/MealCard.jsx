import { Link } from 'react-router-dom';

function MealCard({ meal }) {
  return (
    <article className="meal-card">
      <Link className="meal-card-link" to={`/meal/${meal.idMeal}`}>
        {meal.strMealThumb && (
          <img
            src={meal.strMealThumb}
            alt=""
            className="meal-card-image"
            width="640"
            height="400"
          />
        )}
        <div className="meal-card-content">
          <h2 className="meal-card-title">{meal.strMeal}</h2>
          {meal.strInstructions && (
            <p className="meal-card-copy">{meal.strInstructions.substring(0, 96)}...</p>
          )}
        </div>
      </Link>
      {meal.strYoutube && (
        <div className="meal-card-actions">
          <a className="secondary-button" href={meal.strYoutube} target="_blank" rel="noopener noreferrer">
            Watch video
          </a>
        </div>
      )}
    </article>
  );
}

export default MealCard;
