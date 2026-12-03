import { Link, Route, Routes } from 'react-router-dom';
import HomePage from './pages/HomePage';
import BookDetail from './pages/BookDetail';
import './App.css';

function NotFound() {
  return (
    <main className="not-found">
      <h1>Page not found</h1>
      <p>Sorry, we couldn't find the page you're looking for.</p>
      <Link to="/">Return to the library</Link>
    </main>
  );
}

function App() {
  return (
    <div className="app">
      <header className="site-header">
        <Link to="/" className="brand">
          <span className="brand-icon">S</span>
          <span>StudyMate</span>
        </Link>

        <nav>
          <Link to="/">Explore Books</Link>
        </nav>
      </header>

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/books/:id" element={<BookDetail />} />
        <Route path="*" element={<NotFound />} />
      </Routes>

      <footer className="site-footer">
        <p>StudyMate Library · Discover your next great read.</p>
      </footer>
    </div>
  );
}

export default App;