import React, { useState } from 'react';

const MovieCard = ({ movie }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <div 
      className={`movie-card ${hovered ? 'hovered' : ''}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="poster-wrapper">
        <img src={movie.posterURL} alt={movie.title} />
        <div className="rating-badge">★ {movie.rating}</div>
      </div>
      <div className="movie-info">
        <h3>{movie.title}</h3>
        <div className="stars">
          {'★'.repeat(Math.round(movie.rating / 2))}
          {'☆'.repeat(5 - Math.round(movie.rating / 2))}
          <span>{movie.rating}/10</span>
        </div>
        <p>{movie.description}</p>
      </div>
    </div>
  );
};

export default MovieCard;