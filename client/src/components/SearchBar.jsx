
import { useEffect, useState } from 'react'
import { Search, X } from 'lucide-react'

function SearchBar({ onSearch }) {
  const [query, setQuery] = useState('')

  useEffect(() => {
    const timer = setTimeout(() => {
      onSearch(query.trim())
    }, 400)

    return () => clearTimeout(timer)
  }, [query, onSearch])

  function handleClear() {
    setQuery('')
  }

  return (
    <div className="search-bar">
      <Search size={20} className="search-icon" />

      <input
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Search by book title or author..."
        aria-label="Search books by title or author"
      />

      {query && (
        <button
          type="button"
          className="search-clear"
          onClick={handleClear}
          aria-label="Clear search"
        >
          <X size={18} />
        </button>
      )}
    </div>
  )
}

export default SearchBar
