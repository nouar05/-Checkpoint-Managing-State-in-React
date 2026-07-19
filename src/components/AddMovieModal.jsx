import { useState } from 'react';

const AddMovieModal = ({ isOpen, onClose, onAdd }) => {
  const [newMovie, setNewMovie] = useState({
    title: '',
    description: '',
    posterURL: '',
    rating: 5
  });

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    onAdd(newMovie);
    setNewMovie({ title: '', description: '', posterURL: '', rating: 5 });
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h2>🎬 Add New Movie</h2>
        <form onSubmit={handleSubmit}>
          <input
            placeholder="Title"
            value={newMovie.title}
            onChange={(e) => setNewMovie({...newMovie, title: e.target.value})}
            required
          />
          <textarea
            placeholder="Description"
            value={newMovie.description}
            onChange={(e) => setNewMovie({...newMovie, description: e.target.value})}
            required
          />
          <input
            type="url"
            placeholder="Poster URL"
            value={newMovie.posterURL}
            onChange={(e) => setNewMovie({...newMovie, posterURL: e.target.value})}
            required
          />
          <input
            type="range"
            min="0"
            max="10"
            step="0.5"
            value={newMovie.rating}
            onChange={(e) => setNewMovie({...newMovie, rating: parseFloat(e.target.value)})}
          />
          <button type="submit">Add Movie</button>
        </form>
      </div>
    </div>
  );
};

export default AddMovieModal;