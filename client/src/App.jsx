import { Routes, Route, Navigate } from 'react-router-dom'
import HomePage from './pages/HomePage'
import BookDetail from './pages/BookDetail'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import SpaceBookingPage from './pages/SpaceBookingPage'
import MyBorrowingPage from './pages/MyBorrowingPage'
import ProtectedRoute from './components/ProtectedRoute'
import { ReadingListProvider } from './context/ReadingListContext'
import AuthProvider from './context/AuthProvider'
import './App.css'

function App() {
  return (
    <AuthProvider>
      <ReadingListProvider>
        <div className="app">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/books/:id" element={<BookDetail />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />

            <Route
              path="/space-booking"
              element={
                <ProtectedRoute>
                  <SpaceBookingPage />
                </ProtectedRoute>
              }
            />

            <Route
              path="/my-borrowing"
              element={
                <ProtectedRoute>
                  <MyBorrowingPage />
                </ProtectedRoute>
              }
            />

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </ReadingListProvider>
    </AuthProvider>
  )
}

export default App
