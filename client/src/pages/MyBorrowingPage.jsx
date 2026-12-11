import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowLeft,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  Clock3,
  Send,
  Wallet,
  XCircle,
} from 'lucide-react'
import { useAuth } from '../context/useAuth'
import { useReadingList } from '../context/useReadingList'
import {
  createBorrowRequest,
  getMyBorrowRequests,
} from '../services/borrowService'
import './MyBorrowingPage.css'

function formatDate(value) {
  if (!value) return 'Not available'

  return new Date(value).toLocaleDateString('en-KE', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

function formatFine(value) {
  return `KSh ${Number(value || 0).toFixed(2)}`
}

function getStatusIcon(status) {
  switch (status) {
    case 'APPROVED':
      return <CheckCircle2 size={16} />
    case 'REJECTED':
      return <XCircle size={16} />
    case 'RETURNED':
      return <CheckCircle2 size={16} />
    default:
      return <Clock3 size={16} />
  }
}

function MyBorrowingPage() {
  const { token } = useAuth()
  const { readingList, clearList } = useReadingList()

  const [requests, setRequests] = useState([])
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const [refreshCount, setRefreshCount] = useState(0)

  useEffect(() => {
    let active = true

    async function loadRequests() {
      setLoading(true)
      setError('')

      try {
        const data = await getMyBorrowRequests(token)

        if (active) {
          setRequests(data)
        }
      } catch (err) {
        if (active) {
          setError(err.message || 'Unable to load borrowing history.')
        }
      } finally {
        if (active) {
          setLoading(false)
        }
      }
    }

    loadRequests()

    return () => {
      active = false
    }
  }, [token, refreshCount])

  async function handleBorrowRequest() {
    if (readingList.length === 0) {
      setError('Add books to your reading list first.')
      return
    }

    setSubmitting(true)
    setError('')
    setMessage('')

    try {
      const bookIds = readingList.map((book) => Number(book.id))

      await createBorrowRequest(bookIds, token)

      clearList()
      setMessage('Your borrowing request has been submitted successfully.')
      setRefreshCount((count) => count + 1)
    } catch (err) {
      setError(err.message || 'Unable to submit your borrowing request.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <main className="borrowing-page">
      <div className="borrowing-container">
        <header className="borrowing-header">
          <Link to="/" className="borrowing-brand">
            <BookOpen size={24} />
            Chapter & Co.
          </Link>

          <Link to="/" className="borrowing-back">
            <ArrowLeft size={16} />
            Back to library
          </Link>
        </header>

        <section className="borrowing-intro">
          <p className="section-eyebrow">YOUR LIBRARY ACCOUNT</p>
          <h1>My borrowing</h1>
          <p>
            Submit book requests and keep track of your borrowing
            activity in one place.
          </p>
        </section>

        <section className="borrow-request-panel">
          <div className="borrow-panel-heading">
            <div>
              <p className="section-eyebrow">READY TO BORROW?</p>
              <h2>Your reading list</h2>
            </div>

            <span className="borrow-count">
              {readingList.length} {readingList.length === 1 ? 'book' : 'books'}
            </span>
          </div>

          {readingList.length === 0 ? (
            <div className="borrow-empty">
              <BookOpen size={30} />
              <h3>Your reading list is empty</h3>
              <p>
                Explore the collection and add books before submitting
                a borrowing request.
              </p>
              <Link to="/">Explore books</Link>
            </div>
          ) : (
            <>
              <div className="borrow-selected-books">
                {readingList.map((book) => (
                  <div className="borrow-selected-book" key={book.id}>
                    <div className="borrow-book-icon">
                      <BookOpen size={20} />
                    </div>

                    <div>
                      <strong>{book.title}</strong>
                      <span>{book.author}</span>
                    </div>
                  </div>
                ))}
              </div>

              <button
                type="button"
                className="borrow-submit-button"
                onClick={handleBorrowRequest}
                disabled={submitting}
              >
                <Send size={17} />
                {submitting ? 'Submitting request...' : 'Submit borrowing request'}
              </button>

              <p className="borrow-note">
                Your request will be sent to a librarian for approval.
              </p>
            </>
          )}

          {message && (
            <p className="borrow-success" role="status">
              {message}
            </p>
          )}

          {error && (
            <p className="borrow-error" role="alert">
              {error}
            </p>
          )}
        </section>

        <section className="borrowing-history">
          <div className="borrow-panel-heading">
            <div>
              <p className="section-eyebrow">YOUR ACTIVITY</p>
              <h2>Borrowing history</h2>
            </div>

            <button
              type="button"
              className="borrow-refresh"
              onClick={() => setRefreshCount((count) => count + 1)}
              disabled={loading}
            >
              Refresh
            </button>
          </div>

          {loading ? (
            <p className="borrow-loading">Loading your borrowing history...</p>
          ) : error && requests.length === 0 ? (
            <p className="borrow-error">{error}</p>
          ) : requests.length === 0 ? (
            <div className="borrow-empty">
              <CalendarDays size={30} />
              <h3>No borrowing requests yet</h3>
              <p>Your submitted requests will appear here.</p>
            </div>
          ) : (
            <div className="borrow-request-list">
              {requests.map((request) => (
                <article className="borrow-history-card" key={request.id}>
                  <div className="borrow-history-top">
                    <div>
                      <span className="borrow-request-number">
                        REQUEST #{request.id}
                      </span>
                      <h3>
                        {request.books?.length || 0}{' '}
                        {request.books?.length === 1 ? 'book' : 'books'}
                      </h3>
                    </div>

                    <span
                      className={`borrow-status status-${request.status.toLowerCase()}`}
                    >
                      {getStatusIcon(request.status)}
                      {request.status}
                    </span>
                  </div>

                  <div className="borrow-history-books">
                    {request.books?.map((item) => (
                      <div key={item.bookId}>
                        <BookOpen size={16} />
                        <span>
                          {item.book?.title || 'Unknown book'}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="borrow-history-details">
                    <div>
                      <CalendarDays size={16} />
                      <span>Requested: {formatDate(request.requestedAt)}</span>
                    </div>

                    <div>
                      <Clock3 size={16} />
                      <span>Due: {formatDate(request.dueDate)}</span>
                    </div>

                    <div>
                      <CheckCircle2 size={16} />
                      <span>Returned: {formatDate(request.returnDate)}</span>
                    </div>

                    <div>
                      <Wallet size={16} />
                      <span>Fine: {formatFine(request.fineAmount)}</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  )
}

export default MyBorrowingPage
