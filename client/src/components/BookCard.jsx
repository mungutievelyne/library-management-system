import { Link } from 'react-router-dom';

function BookCard({ book }) {
  return (
    <article className="book-card">
      <div className="book-cover">
        <span className="cover-symbol">▤</span>
        <span className="cover-label">
          {book.genre?.name || 'Library Collection'}
        </span>
      </div>

      <div className="book-card-content">
        <p className="book-genre">
          {book.genre?.name || 'Uncategorized'}
        </p>

        <h3>{book.title}</h3>
        <p className="book-author">by {book.author}</p>

        <div className="book-card-bottom">
          <span className="availability">
            {book.availableCopies > 0
              ? `${book.availableCopies} available`
              : 'Currently unavailable'}
          </span>

          <Link to={`/books/${book.id}`} className="details-link">
            View details →
          </Link>
        </div>
      </div>
    </article>
  );
}

export default BookCard;