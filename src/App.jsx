import { useState } from 'react';
import MovieList from './components/MovieList';
import Filter from './components/Filter';
import AddMovieModal from './components/AddMovieModal';

const App = () => {
  const [movies, setMovies] = useState([
    {
      title: "Inception",
      description: "A thief who steals corporate secrets...",
      posterURL: "https://...",
      rating: 8.8
    },
    // ...more movies
  ]);

  const [titleFilter, setTitleFilter] = useState('');
  const [rateFilter, setRateFilter] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Filter logic
  const filteredMovies = movies.filter(movie => {
    const matchesTitle = movie.title.toLowerCase().includes(titleFilter.toLowerCase());
    const matchesRate = movie.rating >= rateFilter;
    return matchesTitle && matchesRate;
  });

  const addMovie = (movie) => setMovies([...movies, movie]);

  return (
    <div className="app">
      <header>
        <h1>🎬 CineVault</h1>
      </header>
      
      <button onClick={() => setIsModalOpen(true)}>+ Add Movie</button>
      
      <Filter 
        titleFilter={titleFilter} 
        setTitleFilter={setTitleFilter}
        rateFilter={rateFilter}
        setRateFilter={setRateFilter}
      />
      
      <MovieList movies={filteredMovies} />
      
      <AddMovieModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onAdd={addMovie} 
      />
    </div>
  );
};

export default App;