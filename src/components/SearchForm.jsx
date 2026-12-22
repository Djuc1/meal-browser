function SearchForm({ search, setSearch, handleSearch }) {
  return (
    <form onSubmit={handleSearch} className="search-form">
      <label className="field-label" htmlFor="meal-search">Search meals</label>
      <input
        id="meal-search"
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="search-input"
        placeholder="Search for a meal..."
        autoComplete="off"
      />
      <button type="submit" className="primary-button">
        Search
      </button>
    </form>
  );
}

export default SearchForm;
