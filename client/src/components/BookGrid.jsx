
import { useEffect, useState } from 'react'
import { AlertCircle, BookOpen, RefreshCw } from 'lucide-react'
import { getBooks } from '../services/bookService'
import BookCard from './BookCard'

function BookGrid({ genreId, search, sortBy }) {
  const [books, setBooks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [total, setTotal] = useState(0)
  const [retryCount, setRetryCount] = useState(0)

  useEffect(() => {
    const controller = new AbortController()

    async function loadBooks() {
      await Promise.resolve()

      setLoading(true)
      setError('')

      try {
        const response = await getBooks({
          genreId,
          search,
          page: 1,
          limit: 100,
        })

        if (controller.signal.aborted) return

        setBooks(response.data || [])
        setTotal(response.meta?.total ?? response.data?.length ?? 0)
      } catch (err) {
        if (!controller.signal.aborted) {
          setError(err.message || 'Unable to load books.')
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    loadBooks()

    return () => controller.abort()
  }, [genreId, search, retryCount])

  const sortedBooks = [...books].sort((a, b) => {
    if (sortBy === 'author') {
      return a.author.localeCompare(b.author)
    }

    return a.title.localeCompare(b.title)
  })

  if (loading) {
    return (
      <section className="catalog-section">
        <div className="catalog-heading">
          <div>
            <p className="section-eyebrow">THE COLLECTION</p>
            <h2>Explore our library</h2>
          </div>
        </div>

        <div className="book-grid">
          {Array.from({ length: 8 }).map((_, index) => (
            <div className="book-skeleton" key={index}>
              <div className="skeleton-cover" />
              <div className="skeleton-line" />
              <div className="skeleton-line short" />
            </div>
          ))}
        </div>
      </section>
    )
  }

  if (error) {
    return (
      <div className="catalog-message error-message">
        <AlertCircle size={32} />
        <h3>We couldn't load the books</h3>
        <p>{error}</p>

        <button onClick={() => setRetryCount((count) => count + 1)}>
          <RefreshCw size={16} />
          Try again
        </button>
      </div>
    )
  }

  if (books.length === 0) {
    return (
      <div className="catalog-message empty-message">
        <BookOpen size={36} />
        <h3>No books found</h3>
        <p>Try another search or choose a different genre.</p>
      </div>
    )
  }

  return (
    <section className="catalog-section">
      <div className="catalog-heading">
        <div>
          <p className="section-eyebrow">THE COLLECTION</p>
          <h2>Explore our library</h2>
        </div>

        <span className="book-count">
          {total} {total === 1 ? 'book' : 'books'}
        </span>
      </div>

      <div className="book-grid">
        {sortedBooks.map((book) => (
          <BookCard key={book.id} book={book} />
        ))}
      </div>
    </section>
  )
}

export default BookGrid
