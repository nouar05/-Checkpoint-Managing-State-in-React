import React, { useMemo, useState } from 'react';
import MovieList from '../components/MovieList.jsx';
import Filter from '../components/Filter.jsx';
import AddMovieForm from '../components/AddMovieForm.jsx';

function HomePage({ movies, onAddMovie }) {
  const [filters, setFilters] = useState({ title: '', minRating: 0 });

  const filteredMovies = useMemo(() => {
    return movies.filter((movie) => {
      const matchesTitle = movie.title
        .toLowerCase()
        .includes(filters.title.trim().toLowerCase());
      const matchesRating = movie.rating >= filters.minRating;
      return matchesTitle && matchesRating;
    });
  }, [movies, filters]);

  return (
    <>
      <header className="App-header">
        <h1>🎬 Movie Vault</h1>
        <p>Browse, filter, and add your favorite movies</p>
      </header>

      <main className="App-main">
        <AddMovieForm onAddMovie={onAddMovie} />
        <Filter filters={filters} onFilterChange={setFilters} />
        <MovieList movies={filteredMovies} />
      </main>
    </>
  );
}

export default HomePage;
