import { useCallback, useState } from 'react';
import SearchBar from '../components/SearchBar';
import GenreFilter from '../components/GenreFilter';
import BookGrid from '../components/BookGrid';

function HomePage() {
  const [search, setSearch] = useState('');
  const [genreId, setGenreId] = useState('');
  const [sortBy, setSortBy] = useState('title');

  const handleSearch = useCallback((value) => {
    setSearch(value);
  }, []);

  return (
    <main>
      <section className="hero">
        <div className="hero-content">
          <span className="eyebrow">YOUR NEXT CHAPTER STARTS HERE</span>
          <h1>Find a book.<br />Discover a world.</h1>
          <p>
            Explore our library collection, discover new authors
and find the perfect book for your next reading adventure.
          </p>

          <div className="hero-stat">
            A world of stories, all in one place.
          </div>
        </div>

        <div className="hero-decoration" aria-hidden="true">
          <span className="floating-book book-one">BOOKS</span>
          <span className="floating-book book-two">READ</span>
          <span className="floating-book book-three">EXPLORE</span>
        </div>
      </section>

      <section className="catalog-section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">THE COLLECTION</span>
            <h2>Explore our books</h2>
            <p>Find something wonderful to read.</p>
          </div>
        </div>

        <div className="catalog-toolbar">
          <SearchBar onSearch={handleSearch} />

          <GenreFilter
            selectedGenre={genreId}
            onGenreChange={setGenreId}
          />

          <div className="filter-group">
            <label htmlFor="sort-books">Sort by</label>
            <select
              id="sort-books"
              value={sortBy}
              onChange={(event) => setSortBy(event.target.value)}
            >
              <option value="title">Book title</option>
              <option value="author">Author</option>
            </select>
          </div>
        </div>

        <BookGrid
          search={search}
          genreId={genreId}
          sortBy={sortBy}
        />
      </section>
    </main>
  );
}

export default HomePage;