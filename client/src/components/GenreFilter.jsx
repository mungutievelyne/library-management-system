import { useEffect, useState } from 'react';
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

function GenreFilter({ selectedGenre, onGenreChange }) {
  const [genres, setGenres] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;

    async function fetchGenres() {
      try {
        const response = await axios.get(`${API_URL}/genres`);

        if (active) {
          setGenres(Array.isArray(response.data) ? response.data : []);
        }
      } catch {
        if (active) {
          setError('Genres could not be loaded.');
        }
      }
    }

    fetchGenres();

    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="filter-group">
      <label htmlFor="genre-filter">Genre</label>

      <select
        id="genre-filter"
        value={selectedGenre}
        onChange={(event) => onGenreChange(event.target.value)}
      >
        <option value="">All genres</option>

        {genres.map((genre) => (
          <option key={genre.id} value={genre.id}>
            {genre.name}
          </option>
        ))}
      </select>

      {error && <small className="filter-error">{error}</small>}
    </div>
  );
}

export default GenreFilter;