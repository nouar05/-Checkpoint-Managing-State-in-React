import React, { useState } from 'react';
import './AddMovieForm.css';

const emptyForm = {
  title: '',
  description: '',
  posterURL: '',
  trailerURL: '',
  rating: '',
};

function AddMovieForm({ onAddMovie }) {
  const [form, setForm] = useState(emptyForm);
  const [isOpen, setIsOpen] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.title.trim()) return;

    const rating = Math.min(10, Math.max(0, Number(form.rating) || 0));

    onAddMovie({
      id: Date.now(),
      title: form.title.trim(),
      description: form.description.trim(),
      posterURL: form.posterURL.trim(),
      trailerURL: form.trailerURL.trim(),
      rating,
    });

    setForm(emptyForm);
    setIsOpen(false);
  };

  if (!isOpen) {
    return (
      <button className="add-movie-toggle" onClick={() => setIsOpen(true)}>
        + Add Movie
      </button>
    );
  }

  return (
    <form className="add-movie-form" onSubmit={handleSubmit}>
      <div className="form-row">
        <label htmlFor="title">Title *</label>
        <input
          id="title"
          name="title"
          type="text"
          value={form.title}
          onChange={handleChange}
          placeholder="Movie title"
          required
        />
      </div>

      <div className="form-row">
        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          name="description"
          value={form.description}
          onChange={handleChange}
          placeholder="Short synopsis"
          rows="3"
        />
      </div>

      <div className="form-row">
        <label htmlFor="posterURL">Poster URL</label>
        <input
          id="posterURL"
          name="posterURL"
          type="text"
          value={form.posterURL}
          onChange={handleChange}
          placeholder="https://..."
        />
      </div>

      <div className="form-row">
        <label htmlFor="trailerURL">Trailer embed link</label>
        <input
          id="trailerURL"
          name="trailerURL"
          type="text"
          value={form.trailerURL}
          onChange={handleChange}
          placeholder="https://www.youtube.com/embed/..."
        />
      </div>

      <div className="form-row">
        <label htmlFor="rating">Rating (0-10)</label>
        <input
          id="rating"
          name="rating"
          type="number"
          min="0"
          max="10"
          step="0.1"
          value={form.rating}
          onChange={handleChange}
          placeholder="e.g. 8.5"
        />
      </div>

      <div className="form-actions">
        <button type="submit" className="submit-btn">
          Save Movie
        </button>
        <button
          type="button"
          className="cancel-btn"
          onClick={() => {
            setForm(emptyForm);
            setIsOpen(false);
          }}
        >
          Cancel
        </button>
      </div>
    </form>
  );
}

export default AddMovieForm;
