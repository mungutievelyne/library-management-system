import { useEffect, useState } from 'react';
import axios from 'axios';
import BookCard from './BookCard';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

function BookGrid({ search, genreId, sortBy }) {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    async function fetchBooks() {
      try {
        setLoading(true);
        setError('');

        const response = await axios.get(`${API_URL}/books`, {
          params: {
            search: search || undefined,
            genreId: genreId || undefined,
            page: 1,
            limit: 100,
          },
          signal: controller.signal,
        });

        // Our NestJS API returns { data: [...], meta: {...} }
        setBooks(
          Array.isArray(response.data.data) ? response.data.data : [],
        );
      } catch (err) {
        if (!axios.isCancel(err)) {
          setError(
            err.response?.data?.message ||
              'Unable to load books. Please check your connection.',
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchBooks();

    return () => controller.abort();
  }, [search, genreId]);

  const sortedBooks = [...books].sort((a, b) => {
    if (sortBy === 'author') {
      return a.author.localeCompare(b.author);
    }

    if (sortBy === 'title') {
      return a.title.localeCompare(b.title);
    }

    return 0;
  });

  if (loading) {
    return (
      <div className="status-message">
        <div className="spinner" />
        <p>Finding your next great read...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="status-message error-message">
        <h3>Something went wrong</h3>
        <p>{error}</p>
      </div>
    );
  }

  if (sortedBooks.length === 0) {
    return (
      <div className="status-message empty-message">
        <span>📚</span>
        <h3>No books found</h3>
        <p>Try another search term or select a different genre.</p>
      </div>
    );
  }

  return (
    <div className="book-grid">
      {sortedBooks.map((book) => (
        <BookCard key={book.id} book={book} />
      ))}
    </div>
  );
}

export default BookGrid;