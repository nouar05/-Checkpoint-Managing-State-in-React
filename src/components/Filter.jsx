import React from 'react';
import './Filter.css';

function Filter({ filters, onFilterChange }) {
  const handleTitleChange = (e) => {
    onFilterChange({ ...filters, title: e.target.value });
  };

  const handleRatingChange = (e) => {
    onFilterChange({ ...filters, minRating: Number(e.target.value) });
  };

  return (
    <div className="filter-bar">
      <div className="filter-field">
        <label htmlFor="title-filter">Search by title</label>
        <input
          id="title-filter"
          type="text"
          placeholder="e.g. Inception"
          value={filters.title}
          onChange={handleTitleChange}
        />
      </div>

      <div className="filter-field">
        <label htmlFor="rating-filter">
          Minimum rating: <span className="rating-value">{filters.minRating}</span>
        </label>
        <input
          id="rating-filter"
          type="range"
          min="0"
          max="10"
          step="0.5"
          value={filters.minRating}
          onChange={handleRatingChange}
        />
      </div>
    </div>
  );
}

export default Filter;
