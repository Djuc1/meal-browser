import { Link } from 'react-router-dom';

function MealCard({ meal }) {
  const preview = meal.aiDescription
    || (meal.strInstructions ? `${meal.strInstructions.substring(0, 96)}...` : '');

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
          {meal.isAiGenerated && <span className="ai-badge">AI recipe</span>}
          <h2 className="meal-card-title">{meal.strMeal}</h2>
          {preview && (
            <p className="meal-card-copy">{preview}</p>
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
