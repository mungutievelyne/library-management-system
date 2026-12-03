
import { useReadingList } from '../context/ReadingListContext';
import { Link, useLocation } from 'react-router-dom';
<Link to="/spaces/book">Book a space</Link>

function Navbar() {
  const { readingList } = useReadingList();
  const token = localStorage.getItem('access_token');
  const location = useLocation();

  return (
    <header className="site-header">
      <Link to="/" className="brand">
        <span className="brand-icon">S</span>
        <span>StudyMate</span>
      </Link>

      <nav className="main-navigation">
        <Link to="/">Explore Books</Link>

        <span className="reading-list-count">
          Reading List ({readingList.length})
        </span>

        {token ? (
          <span className="nav-auth-status">Signed in</span>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}
       
      </nav>
    </header>
  );
}

export default Navbar;
