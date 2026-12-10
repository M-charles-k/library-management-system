
import { Link } from 'react-router-dom'
import { ArrowUpRight, BookOpen } from 'lucide-react'

function BookCard({ book }) {
  const coverUrl = book.isbn
    ? `https://covers.openlibrary.org/b/isbn/${book.isbn}-L.jpg`
    : null

  return (
    <Link to={`/books/${book.id}`} className="book-card">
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
  )
}

export default BookCard
