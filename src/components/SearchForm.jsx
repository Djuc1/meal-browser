function SearchForm({ search, setSearch, handleSearch, aiEnabled, setAiEnabled }) {
  return (
    <form onSubmit={handleSearch} className="search-form">
      <label className="field-label" htmlFor="meal-search">Search meals</label>
      <input
        id="meal-search"
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="search-input"
        placeholder={aiEnabled ? 'Try “Egusi soup” or “Jollof rice”...' : 'Search for a meal...'}
        autoComplete="off"
      />
      <button type="submit" className="primary-button">
        Search
      </button>
      <label className="ai-toggle">
        <input
          type="checkbox"
          checked={aiEnabled}
          onChange={(e) => setAiEnabled(e.target.checked)}
        />
        <span>
          <strong>Use AI chef for Nigerian &amp; local dishes</strong>
          <span className="ai-toggle-hint">
            Free open-source model. Empty database searches also fall back to AI.
          </span>
        </span>
      </label>
    </form>
  );
}

export default SearchForm;
