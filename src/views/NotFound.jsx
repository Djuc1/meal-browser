import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <section className="not-found" aria-labelledby="not-found-title">
      <p className="not-found-mark" aria-hidden="true">404</p>
      <h1 id="not-found-title">This recipe is off the menu.</h1>
      <p>The page may have moved or the address may be incomplete.</p>
      <Link className="primary-button" to="/">Return home</Link>
    </section>
  );
}

export default NotFound;
