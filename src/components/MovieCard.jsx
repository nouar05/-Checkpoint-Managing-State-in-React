import React from 'react';
import { useNavigate } from 'react-router-dom';
import './MovieCard.css';

function MovieCard({ movie }) {
  const { id, title, description, posterURL, rating } = movie;
  const navigate = useNavigate();

  const goToDetail = () => navigate(`/movie/${id}`);

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      goToDetail();
    }
  };

  return (
    <div
      className="movie-card"
      onClick={goToDetail}
      onKeyDown={handleKeyDown}
      role="button"
      tabIndex={0}
    >
      <div className="movie-poster-wrapper">
        <img
          className="movie-poster"
          src={posterURL || 'https://via.placeholder.com/300x445?text=No+Poster'}
          alt={`${title} poster`}
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = 'https://via.placeholder.com/300x445?text=No+Poster';
          }}
        />
        <span className="movie-rating-badge">⭐ {rating}</span>
      </div>
      <div className="movie-info">
        <h3 className="movie-title">{title}</h3>
        <p className="movie-description">{description}</p>
      </div>
    </div>
  );
}

export default MovieCard;
