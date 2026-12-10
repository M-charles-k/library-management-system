
import { useCallback, useEffect, useState } from 'react'
import { BookOpen, ChevronDown, Library, Sparkles } from 'lucide-react'
import SearchBar from '../components/SearchBar'
import BookGrid from '../components/BookGrid'
import { getGenres } from '../services/bookService'

function HomePage() {
  const [genres, setGenres] = useState([])
  const [selectedGenre, setSelectedGenre] = useState('')
  const [search, setSearch] = useState('')
  const [sortBy, setSortBy] = useState('title')
  const [genreError, setGenreError] = useState('')

  const handleSearch = useCallback((value) => {
    setSearch(value)
  }, [])

  useEffect(() => {
    let active = true

    async function loadGenres() {
      try {
        const data = await getGenres()

        if (active) {
          setGenres(data)
        }
      } catch (error) {
        if (active) {
          setGenreError(error.message || 'Unable to load genres.')
        }
      }
    }

    loadGenres()

    return () => {
      active = false
    }
  }, [])

  return (
    <div className="home-page">
      <header className="site-header">
        <a href="/" className="brand">
          <span className="brand-icon">
            <BookOpen size={23} />
          </span>

          <span>
            Chapter <span className="brand-amp">&</span> Co.
          </span>
        </a>

        <nav className="header-nav">
          <a href="#catalog">Explore books</a>
          <a href="#about">About</a>
        </nav>

        <a href="#catalog" className="header-action">
          Browse collection
          <span>↗</span>
        </a>
      </header>

      <main>
        <section className="hero-section">
          <div className="hero-content">
            <span className="hero-label">
              <Sparkles size={15} />
              YOUR NEXT CHAPTER STARTS HERE
            </span>

            <h1>
              Every book opens
              <br />
              <span>a new world.</span>
            </h1>

            <p>
              Discover stories, explore ideas and find your next
              great read in our growing library collection.
            </p>

            <div className="hero-search">
              <SearchBar onSearch={handleSearch} />
            </div>

            <div className="hero-note">
              <Library size={16} />
              Discover books across different genres
            </div>
          </div>

          <div className="hero-decoration" aria-hidden="true">
            <div className="decoration-circle" />
            <div className="decoration-card decoration-card-one">
              <BookOpen size={30} />
              <span>Stories worth sharing</span>
            </div>
            <div className="decoration-card decoration-card-two">
              <span className="decoration-number">01</span>
              <span>Find your next favourite</span>
            </div>
            <div className="decoration-orbit" />
          </div>
        </section>

        <section className="catalog-area" id="catalog">
          <div className="catalog-toolbar">
            <div className="genre-filter">
              <span className="filter-label">Browse by genre</span>

              <div className="genre-list">
                <button
                  className={`genre-button ${selectedGenre === '' ? 'active' : ''}`}
                  onClick={() => setSelectedGenre('')}
                >
                  All books
                </button>

                {genres.map((genre) => (
                  <button
                    key={genre.id}
                    className={`genre-button ${
                      selectedGenre === String(genre.id) ? 'active' : ''
                    }`}
                    onClick={() => setSelectedGenre(String(genre.id))}
                  >
                    {genre.name}
                  </button>
                ))}
              </div>

              {genreError && (
                <p className="genre-error">{genreError}</p>
              )}
            </div>

            <label className="sort-control">
              <span>Sort by</span>
              <span className="sort-select-wrap">
                <select
                  value={sortBy}
                  onChange={(event) => setSortBy(event.target.value)}
                >
                  <option value="title">Book title</option>
                  <option value="author">Author name</option>
                </select>
                <ChevronDown size={16} />
              </span>
            </label>
          </div>

          <BookGrid
            genreId={selectedGenre}
            search={search}
            sortBy={sortBy}
          />
        </section>

        <section className="about-section" id="about">
          <div className="about-icon">
            <BookOpen size={25} />
          </div>

          <div>
            <p className="section-eyebrow">A SPACE FOR READERS</p>
            <h2>Good books. Great discoveries.</h2>
            <p>
              Chapter & Co. makes it easier to explore our library,
              discover different subjects and find books that inspire you.
            </p>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <a href="/" className="footer-brand">Chapter & Co.</a>
        <span>Discover something worth reading.</span>
        <span>© {new Date().getFullYear()} Chapter & Co.</span>
      </footer>
    </div>
  )
}

export default HomePage
