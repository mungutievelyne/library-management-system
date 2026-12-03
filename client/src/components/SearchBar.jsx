import { useEffect, useState } from 'react';

function SearchBar({ onSearch }) {
  const [input, setInput] = useState('');

  useEffect(() => {
    const timer = setTimeout(() => {
      onSearch(input.trim());
    }, 400);

    return () => clearTimeout(timer);
  }, [input, onSearch]);

  return (
    <div className="search-box">
      <span className="search-icon">⌕</span>
      <input
        type="search"
        placeholder="Search by book title or author..."
        value={input}
        onChange={(event) => setInput(event.target.value)}
        aria-label="Search books"
      />
    </div>
  );
}

export default SearchBar;