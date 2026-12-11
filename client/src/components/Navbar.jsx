
import { BookOpen, Bookmark } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { useReadingList } from '../context/useReadingList'
import { useAuth } from '../context/useAuth'

function Navbar() {
  const { readingList } = useReadingList()
  const { isAuthenticated, user, logout } = useAuth()
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate('/', { replace: true })
  }

  return (
    <header className="site-header">
      <Link to="/" className="brand">
        <span className="brand-icon">
          <BookOpen size={23} />
        </span>

        <span>
          Chapter <span className="brand-amp">&</span> Co.
        </span>
      </Link>

      <nav className="header-nav">
        <Link to="/#catalog">Explore books</Link>
        <Link to="/#about">About</Link>
      </nav>

      <div className="navbar-actions">
        <div
          className="reading-list-indicator"
          aria-label={`${readingList.length} books in reading list`}
        >
          <Bookmark size={18} />
          <span>Reading list</span>
          <span className="reading-list-number">
            {readingList.length}
          </span>
        </div>

        <Link to="/#catalog" className="header-action">
          Browse collection
          <span>↗</span>
        </Link>

        {isAuthenticated ? (
          <>
            <span className="navbar-user">
              Hi, {user?.name || 'Reader'}
            </span>

            <Link to="/space-booking" className="header-action">
              Book a space
            </Link>

            <button
              type="button"
              className="header-action navbar-logout"
              onClick={handleLogout}
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="header-action">
              Login
            </Link>

            <Link to="/register" className="header-action">
              Register
            </Link>
          </>
        )}
      </div>
    </header>
  )
}

export default Navbar
