import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import './MovieDetailPage.css';

function MovieDetailPage({ movies }) {
  const { id } = useParams();
  const movie = movies.find((m) => String(m.id) === id);

  if (!movie) {
    return <Navigate to="/" replace />;
  }

  const { title, description, posterURL, trailerURL, rating } = movie;

  return (
    <div className="detail-page">
      <div className="detail-header">
        <Link to="/" className="back-link">
          ← Back to Home
        </Link>
      </div>

      <div className="detail-content">
        <img
          className="detail-poster"
          src={posterURL || 'https://via.placeholder.com/300x445?text=No+Poster'}
          alt={`${title} poster`}
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = 'https://via.placeholder.com/300x445?text=No+Poster';
          }}
        />

        <div className="detail-info">
          <h1>{title}</h1>
          <span className="detail-rating">⭐ {rating}</span>
          <p className="detail-description">{description}</p>

          {trailerURL ? (
            <div className="trailer-wrapper">
              <iframe
                className="trailer-iframe"
                src={trailerURL}
                title={`${title} trailer`}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          ) : (
            <p className="no-trailer">No trailer available for this movie.</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default MovieDetailPage;
