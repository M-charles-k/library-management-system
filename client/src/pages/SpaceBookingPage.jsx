
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { BookOpen, CalendarDays } from 'lucide-react'
import { useAuth } from '../context/useAuth'
import { getSpaces, createBooking } from '../services/spaceService'

function SpaceBookingPage() {
  const { token } = useAuth()

  const [spaces, setSpaces] = useState([])
  const [loadingSpaces, setLoadingSpaces] = useState(true)
  const [submitting, setSubmitting] = useState(false)

  const [formData, setFormData] = useState({
    space: '',
    date: '',
    startTime: '',
    endTime: '',
  })

  const [message, setMessage] = useState('')
  const [messageType, setMessageType] = useState('')

  useEffect(() => {
    let active = true

    async function loadSpaces() {
      setLoadingSpaces(true)

      try {
        const data = await getSpaces(token)

        if (active) {
          setSpaces(data)
        }
      } catch (error) {
        if (active) {
          setMessage(error.message || 'Unable to load library spaces.')
          setMessageType('error')
        }
      } finally {
        if (active) {
          setLoadingSpaces(false)
        }
      }
    }

    loadSpaces()

    return () => {
      active = false
    }
  }, [token])

  function handleChange(event) {
    const { name, value } = event.target

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }))

    setMessage('')
    setMessageType('')
  }

  async function handleSubmit(event) {
    event.preventDefault()

    if (formData.endTime <= formData.startTime) {
      setMessage('End time must be later than start time.')
      setMessageType('error')
      return
    }

    const startTime = new Date(
      `${formData.date}T${formData.startTime}`
    )

    const endTime = new Date(
      `${formData.date}T${formData.endTime}`
    )

    if (startTime <= new Date()) {
      setMessage('Please select a future booking time.')
      setMessageType('error')
      return
    }

    setSubmitting(true)
    setMessage('')
    setMessageType('')

    try {
      await createBooking(
        {
          spaceId: Number(formData.space),
          startTime: startTime.toISOString(),
          endTime: endTime.toISOString(),
        },
        token
      )

      setMessage(
        'Your booking has been confirmed successfully.'
      )
      setMessageType('success')

      setFormData((previous) => ({
        ...previous,
        date: '',
        startTime: '',
        endTime: '',
      }))
    } catch (error) {
      setMessage(
        error.message || 'Unable to complete your booking.'
      )
      setMessageType('error')
    } finally {
      setSubmitting(false)
    }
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
            disabled={loadingSpaces || spaces.length === 0}
          >
            <option value="">
              {loadingSpaces
                ? 'Loading library spaces...'
                : spaces.length === 0
                  ? 'No spaces currently available'
                  : 'Select a library space'}
            </option>

            {spaces.map((space) => (
              <option key={space.id} value={space.id}>
                {space.name} (Capacity: {space.capacity})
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
            <p
              className="booking-message"
              role={messageType === 'error' ? 'alert' : 'status'}
            >
              {message}
            </p>
          )}

          <button
            type="submit"
            disabled={loadingSpaces || spaces.length === 0 || submitting}
          >
            {submitting ? 'Submitting booking...' : 'Confirm booking'}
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
