import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage.jsx';
import MovieDetailPage from './pages/MovieDetailPage.jsx';
import './App.css';

const initialMovies = [
  {
    id: 1,
    title: 'Inception',
    description: 'A thief who steals corporate secrets through dream-sharing technology is given a chance to have his criminal history erased.',
    posterURL: 'https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_SX300.jpg',
    trailerURL: 'https://www.youtube.com/embed/YoHD9XEInc0',
    rating: 8.8,
  },
  {
    id: 2,
    title: 'The Shawshank Redemption',
    description: 'Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.',
    posterURL: 'https://m.media-amazon.com/images/M/MV5BMDFkYTc0MGEtZmNhMC00ZDIzLWFmNTEtODM1ZmRlYWMwMWFmXkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_SX300.jpg',
    trailerURL: 'https://www.youtube.com/embed/6hB3S9bIaco',
    rating: 9.3,
  },
  {
    id: 3,
    title: 'Interstellar',
    description: 'A team of explorers travel through a wormhole in space in an attempt to ensure humanity\'s survival.',
    posterURL: 'https://m.media-amazon.com/images/M/MV5BZjdkOTU3MDktN2IxOS00OGEyLWFmMjktY2FiMmZkNWIyODZiXkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_SX300.jpg',
    trailerURL: 'https://www.youtube.com/embed/zSWdZVtXT7E',
    rating: 8.6,
  },
  {
    id: 4,
    title: 'La La Land',
    description: 'While navigating their careers in Los Angeles, a pianist and an actress fall in love while attempting to reconcile their aspirations.',
    posterURL: 'https://m.media-amazon.com/images/M/MV5BMzUzNDM2NzM2MV5BMl5BanBnXkFtZTgwNTM3NTg4OTE@._V1_SX300.jpg',
    trailerURL: 'https://www.youtube.com/embed/0pdqf4P9MB8',
    rating: 8.0,
  },
];

function App() {
  const [movies, setMovies] = useState(initialMovies);

  const handleAddMovie = (newMovie) => {
    setMovies((prev) => [newMovie, ...prev]);
  };

  return (
    <div className="App">
      <Routes>
        <Route
          path="/"
          element={<HomePage movies={movies} onAddMovie={handleAddMovie} />}
        />
        <Route path="/movie/:id" element={<MovieDetailPage movies={movies} />} />
      </Routes>
    </div>
  );
}

export default App;
