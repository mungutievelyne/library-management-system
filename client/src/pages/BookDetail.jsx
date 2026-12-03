import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

function BookDetail() {
  const { id } = useParams();

  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    async function fetchBook() {
      try {
        setLoading(true);
        setError('');

        const response = await axios.get(`${API_URL}/books/${id}`, {
          signal: controller.signal,
        });

        setBook(response.data);
      } catch (err) {
        if (!axios.isCancel(err)) {
          setError(
            err.response?.status === 404
              ? 'This book could not be found.'
              : 'Unable to load book details. Please try again.',
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchBook();

    return () => controller.abort();
  }, [id]);

  if (loading) {
    return (
      <div className="status-message">
        <div className="spinner" />
        <p>Loading book details...</p>
      </div>
    );
  }

  if (error) {
    return (
      <main className="detail-page">
        <Link to="/" className="back-link">← Back to library</Link>
        <div className="status-message error-message">
          <h3>{error}</h3>
        </div>
      </main>
    );
  }

  if (!book) return null;

  return (
    <main className="detail-page">
      <Link to="/" className="back-link">← Back to library</Link>

      <section className="detail-card">
        <div className="detail-cover">
          <span>▤</span>
          <p>{book.genre?.name || 'LIBRARY COLLECTION'}</p>
        </div>

        <div className="detail-content">
          <span className="eyebrow">BOOK DETAILS</span>
          <h1>{book.title}</h1>
          <p className="detail-author">Written by {book.author}</p>

          <div className="detail-meta">
            <div>
              <span>Genre</span>
              <strong>{book.genre?.name || 'Not specified'}</strong>
            </div>

            <div>
              <span>Published</span>
              <strong>{book.publishedYear || 'Not specified'}</strong>
            </div>

            <div>
              <span>ISBN</span>
              <strong>{book.isbn}</strong>
            </div>

            <div>
              <span>Available copies</span>
              <strong>{book.availableCopies ?? 0}</strong>
            </div>

            <div>
              <span>Total copies</span>
              <strong>
                {book.totalCopies ?? book.availableCopies ?? 0}
              </strong>
            </div>
          </div>

          <div className="detail-description">
            <h2>About this book</h2>
            <p>{book.description || 'No description is available yet.'}</p>
          </div>

          <span className={`availability-badge ${
            book.availableCopies > 0 ? 'available' : 'unavailable'
          }`}>
            {book.availableCopies > 0
              ? 'Available in the library'
              : 'Currently unavailable'}
          </span>
        </div>
      </section>
    </main>
  );
}

export default BookDetail;