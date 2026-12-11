
import {
  useEffect,
  useMemo,
  useReducer,
} from 'react'
import ReadingListContext from './ReadingList'

const STORAGE_KEY = 'chapter-co-reading-list'

function loadReadingList() {
  try {
    const savedList = localStorage.getItem(STORAGE_KEY)

    if (!savedList) return []

    const parsedList = JSON.parse(savedList)

    return Array.isArray(parsedList) ? parsedList : []
  } catch (error) {
    console.error('Unable to restore reading list:', error)
    return []
  }
}

function readingListReducer(state, action) {
  switch (action.type) {
    case 'ADD_BOOK': {
      const book = action.payload

      if (!book || book.id === undefined || book.id === null) {
        return state
      }

      const alreadyExists = state.some(
        (item) => String(item.id) === String(book.id)
      )

      if (alreadyExists) return state

      return [...state, book]
    }

    case 'REMOVE_BOOK':
      return state.filter(
        (book) => String(book.id) !== String(action.payload)
      )

    case 'CLEAR_LIST':
      return []

    default:
      return state
  }
}

export function ReadingListProvider({ children }) {
  const [readingList, dispatch] = useReducer(
    readingListReducer,
    undefined,
    loadReadingList
  )

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(readingList)
      )
    } catch (error) {
      console.error('Unable to save reading list:', error)
    }
  }, [readingList])

  const value = useMemo(
    () => ({
      readingList,

      addBook: (book) => {
        dispatch({ type: 'ADD_BOOK', payload: book })
      },

      removeBook: (bookId) => {
        dispatch({ type: 'REMOVE_BOOK', payload: bookId })
      },

      clearList: () => {
        dispatch({ type: 'CLEAR_LIST' })
      },
    }),
    [readingList]
  )

  return (
    <ReadingListContext.Provider value={value}>
      {children}
    </ReadingListContext.Provider>
  )
}
