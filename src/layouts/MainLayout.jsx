import { NavLink, Outlet } from 'react-router-dom';

function MainLayout() {
  return (
    <div className="app-shell">
      <header className="site-header">
        <div className="header-inner">
          <NavLink to="/" className="brand" aria-label="Meal Search home">
            Meal <span className="brand-mark">Search</span>
          </NavLink>
          <nav className="primary-nav" aria-label="Primary navigation">
            <NavLink
              to="/"
              end
              className="nav-link"
            >
              Home
            </NavLink>
            <NavLink
              to="/ingredients"
              className="nav-link"
            >
              Ingredients
            </NavLink>
          </nav>
        </div>
      </header>
      <main className="page-shell">
        <Outlet />
      </main>
    </div>
  );
}

export default MainLayout;
