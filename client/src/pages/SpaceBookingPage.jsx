
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { BookOpen, CalendarDays } from 'lucide-react'

const spaces = [
  { id: 'study-room-1', name: 'Study Room 1' },
  { id: 'study-room-2', name: 'Study Room 2' },
  { id: 'discussion-room', name: 'Discussion Room' },
  { id: 'computer-area', name: 'Computer Area' },
]

function SpaceBookingPage() {
  const [formData, setFormData] = useState({
    space: '',
    date: '',
    startTime: '',
    endTime: '',
  })

  const [message, setMessage] = useState('')

  function handleChange(event) {
    const { name, value } = event.target

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }))

    setMessage('')
  }

  function handleSubmit(event) {
    event.preventDefault()

    if (formData.endTime <= formData.startTime) {
      setMessage('End time must be later than start time.')
      return
    }

    setMessage(
      'Your form is valid. Booking submission is not yet connected to the backend.'
    )
  }

  return (
    <main className="booking-page">
      <div className="booking-card">
        <Link to="/" className="auth-brand">
          <BookOpen size={25} />
          <span>Chapter & Co.</span>
        </Link>

        <div className="booking-heading">
          <CalendarDays size={30} />
          <p className="section-eyebrow">PLAN YOUR STUDY SESSION</p>
          <h1>Book a library space</h1>
          <p>
            Select a space and choose a convenient date and time.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="booking-form">
          <label htmlFor="space">Choose a space</label>
          <select
            id="space"
            name="space"
            value={formData.space}
            onChange={handleChange}
            required
          >
            <option value="">Select a library space</option>
            {spaces.map((space) => (
              <option key={space.id} value={space.id}>
                {space.name}
              </option>
            ))}
          </select>

          <label htmlFor="date">Booking date</label>
          <input
            id="date"
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            min={new Date().toLocaleDateString('en-CA')}
            required
          />

          <div className="booking-time-fields">
            <div>
              <label htmlFor="startTime">Start time</label>
              <input
                id="startTime"
                type="time"
                name="startTime"
                value={formData.startTime}
                onChange={handleChange}
                required
              />
            </div>

            <div>
              <label htmlFor="endTime">End time</label>
              <input
                id="endTime"
                type="time"
                name="endTime"
                value={formData.endTime}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          {message && (
            <p className="booking-message" role="status">
              {message}
            </p>
          )}

          <button type="submit">
            Review booking details
          </button>
        </form>

        <Link to="/" className="auth-back-link">
          Back to the library
        </Link>
      </div>
    </main>
  )
}

export default SpaceBookingPage
