
import { Link } from 'react-router-dom';
import { useReadingList } from '../context/ReadingListContext';

function BookCard({ book }) {
  const { readingList, addBook, removeBook } = useReadingList();

  const isAdded = readingList.some((item) => item.id === book.id);

  function handleReadingList() {
    if (isAdded) {
      removeBook(book.id);
    } else {
      addBook(book);
    }
  }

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

        <button
          type="button"
          className="reading-list-button"
          onClick={handleReadingList}
        >
          {isAdded ? '✓ Remove from list' : '+ Add to reading list'}
        </button>
      </div>
    </article>
  );
}

export default BookCard;
