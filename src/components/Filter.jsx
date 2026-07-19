const Filter = ({ titleFilter, setTitleFilter, rateFilter, setRateFilter }) => {
  return (
    <div className="filter-bar">
      <div className="filter-group">
        <label>Search by Title</label>
        <input
          type="text"
          placeholder="e.g. Inception..."
          value={titleFilter}
          onChange={(e) => setTitleFilter(e.target.value)}
        />
      </div>
      
      <div className="filter-group">
        <label>Minimum Rating: {rateFilter}</label>
        <input
          type="range"
          min="0"
          max="10"
          step="0.5"
          value={rateFilter}
          onChange={(e) => setRateFilter(parseFloat(e.target.value))}
        />
      </div>
      
      <button onClick={() => { setTitleFilter(''); setRateFilter(0); }}>
        Clear Filters
      </button>
    </div>
  );
};

export default Filter;