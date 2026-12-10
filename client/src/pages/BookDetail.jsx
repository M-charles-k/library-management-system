
import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  BookOpen,
  CalendarDays,
  Library,
  Hash,
  UserRound,
  AlertCircle,
  RefreshCw,
} from 'lucide-react'
import { getBookById } from '../services/bookService'

function BookDetail() {
  const { id } = useParams()

  const [book, setBook] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()

    async function loadBook() {
      setLoading(true)
      setError('')
      setBook(null)

      try {
        const data = await getBookById(id)

        if (!controller.signal.aborted) {
          setBook(data)
        }
      } catch (err) {
        if (!controller.signal.aborted) {
          setError(err.message || 'Unable to load this book.')
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    loadBook()

    return () => controller.abort()
  }, [id])

  if (loading) {
    return (
      <main className="detail-page">
        <Link to="/" className="back-link">
          <ArrowLeft size={17} />
          Back to catalog
        </Link>

        <div className="detail-loading">
          <div className="detail-cover-skeleton" />
          <div className="detail-info-skeleton">
            <div />
            <div />
            <div />
            <div />
          </div>
        </div>
      </main>
    )
  }

  if (error || !book) {
    return (
      <main className="detail-page">
        <Link to="/" className="back-link">
          <ArrowLeft size={17} />
          Back to catalog
        </Link>

        <div className="catalog-message error-message">
          <AlertCircle size={32} />
          <h3>Book not available</h3>
          <p>{error || 'We could not find this book.'}</p>

          <button onClick={() => window.location.reload()}>
            <RefreshCw size={16} />
            Try again
          </button>
        </div>
      </main>
    )
  }

  const coverUrl = book.isbn
    ? `https://covers.openlibrary.org/b/isbn/${book.isbn}-L.jpg`
    : null

  return (
    <div className="detail-page">
      <header className="detail-header">
        <Link to="/" className="detail-brand">
          <BookOpen size={22} />
          Chapter & Co.
        </Link>

        <Link to="/" className="back-link">
          <ArrowLeft size={17} />
          Back to catalog
        </Link>
      </header>

      <main className="detail-content">
        <div className="detail-cover">
          {coverUrl && (
            <img
              src={coverUrl}
              alt={`Cover of ${book.title}`}
              onError={(event) => {
                event.currentTarget.style.display = 'none'
              }}
            />
          )}

          <div className="detail-cover-fallback">
            <BookOpen size={58} />
            <span>{book.title}</span>
          </div>
        </div>

        <div className="detail-information">
          <span className="detail-category">
            {book.genre?.name || 'General collection'}
          </span>

          <p className="section-eyebrow">BOOK DETAILS</p>

          <h1>{book.title}</h1>

          <p className="detail-author">
            by <strong>{book.author}</strong>
          </p>

          <p className="detail-description">
            Explore this title in our library collection.
            Discover more about the author, publication and availability.
          </p>

          <div className="detail-divider" />

          <div className="detail-meta">
            <div className="meta-item">
              <CalendarDays size={19} />
              <div>
                <span>Publication year</span>
                <strong>{book.publicationYear || 'Not available'}</strong>
              </div>
            </div>

            <div className="meta-item">
              <Hash size={19} />
              <div>
                <span>ISBN</span>
                <strong>{book.isbn || 'Not available'}</strong>
              </div>
            </div>

            <div className="meta-item">
              <Library size={19} />
              <div>
                <span>Total copies</span>
                <strong>{book.totalCopies ?? 'Not available'}</strong>
              </div>
            </div>

            <div className="meta-item">
              <UserRound size={19} />
              <div>
                <span>Author</span>
                <strong>{book.author}</strong>
              </div>
            </div>
          </div>

          <Link to="/" className="detail-button">
            <ArrowLeft size={17} />
            Explore more books
          </Link>
        </div>
      </main>
    </div>
  )
}

export default BookDetail
