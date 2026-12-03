
import { useState } from 'react';

function SpaceBookingPage() {
  const [formData, setFormData] = useState({
    space: '',
    date: '',
    startTime: '',
    endTime: '',
  });

  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const today = new Date().toLocaleDateString('en-CA');

  function handleChange(event) {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });

    setMessage('');
    setError('');
  }

  function handleSubmit(event) {
    event.preventDefault();
    setMessage('');
    setError('');

    if (formData.endTime <= formData.startTime) {
      setError('End time must be later than start time.');
      return;
    }

    setMessage(
      'Your booking details are ready. Booking submission will be available once the booking API is connected.',
    );
  }

  return (
    <main className="auth-page">
      <section className="auth-card">
        <span className="eyebrow">STUDY SPACE</span>

        <h1>Book a study space</h1>

        <p className="auth-intro">
          Choose a space and select a convenient date and time
          for your study session.
        </p>

        {error && <p className="auth-error">{error}</p>}
        {message && <p className="auth-success">{message}</p>}

        <form onSubmit={handleSubmit} className="auth-form">
          <label htmlFor="space">Choose a space</label>
          <select
            id="space"
            name="space"
            value={formData.space}
            onChange={handleChange}
            required
          >
            <option value="">Select a study space</option>
            <option value="Study Room 1">Study Room 1</option>
            <option value="Study Room 2">Study Room 2</option>
            <option value="Computer Lab">Computer Lab</option>
            <option value="Group Study Area">Group Study Area</option>
          </select>

          <label htmlFor="date">Booking date</label>
          <input
            id="date"
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            min={today}
            required
          />

          <label htmlFor="startTime">Start time</label>
          <input
            id="startTime"
            type="time"
            name="startTime"
            value={formData.startTime}
            onChange={handleChange}
            required
          />

          <label htmlFor="endTime">End time</label>
          <input
            id="endTime"
            type="time"
            name="endTime"
            value={formData.endTime}
            onChange={handleChange}
            required
          />

          <button type="submit">
            Continue with booking
          </button>
        </form>
      </section>
    </main>
  );
}

export default SpaceBookingPage;
