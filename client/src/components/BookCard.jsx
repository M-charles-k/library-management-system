
import { Link } from 'react-router-dom'
import {
  ArrowUpRight,
  BookOpen,
  Bookmark,
  BookmarkCheck,
} from 'lucide-react'
import { useReadingList } from '../context/useReadingList'

function BookCard({ book }) {
  const { readingList, addBook, removeBook } = useReadingList()

  const isSaved = readingList.some(
    (item) => String(item.id) === String(book.id)
  )

  const coverUrl = book.isbn
    ? `https://covers.openlibrary.org/b/isbn/${book.isbn}-L.jpg`
    : null

  function handleReadingList() {
    if (isSaved) {
      removeBook(book.id)
    } else {
      addBook(book)
    }
  }

  return (
    <article className="book-card">
      <Link to={`/books/${book.id}`} className="book-card-link">
        <div className="book-cover">
          {coverUrl ? (
            <img
              src={coverUrl}
              alt={`Cover of ${book.title}`}
              loading="lazy"
              onError={(event) => {
                event.currentTarget.style.display = 'none'
              }}
            />
          ) : null}

          <div className="cover-fallback">
            <BookOpen size={38} />
            <span>{book.title}</span>
          </div>

          <span className="cover-year">
            {book.publicationYear || 'Classic'}
          </span>

          <span className="cover-arrow">
            <ArrowUpRight size={18} />
          </span>
        </div>

        <div className="book-card-info">
          <span className="book-genre">
            {book.genre?.name || 'General'}
          </span>

          <h3>{book.title}</h3>

          <p>{book.author}</p>
        </div>
      </Link>

      <button
        type="button"
        className={`reading-list-toggle ${isSaved ? 'saved' : ''}`}
        onClick={handleReadingList}
        aria-pressed={isSaved}
      >
        {isSaved ? (
          <>
            <BookmarkCheck size={17} />
            Remove from list
          </>
        ) : (
          <>
            <Bookmark size={17} />
            Add to reading list
          </>
        )}
      </button>
    </article>
  )
}

export default BookCard
