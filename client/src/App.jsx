
import { Link, Route, Routes } from 'react-router-dom';
import HomePage from './pages/HomePage';
import BookDetail from './pages/BookDetail';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import SpaceBookingPage from './pages/SpaceBookingPage';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import { ReadingListProvider } from './context/ReadingListContext';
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
    <ReadingListProvider>
      <div className="app">
        <Navbar />

        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/books/:id" element={<BookDetail />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          <Route
            path="/spaces/book"
            element={
              <ProtectedRoute>
                <SpaceBookingPage />
              </ProtectedRoute>
            }
          />

          <Route path="*" element={<NotFound />} />
        </Routes>

        <footer className="site-footer">
          <p>StudyMate Library · Discover your next great read.</p>
        </footer>
      </div>
    </ReadingListProvider>
  );
}

export default App;
