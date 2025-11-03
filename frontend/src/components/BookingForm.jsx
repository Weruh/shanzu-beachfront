import { useEffect, useState } from 'react';
import { apiClient } from '../lib/apiClient.js';

const initialState = {
  apartmentId: '',
  guestName: '',
  guestEmail: '',
  guestPhone: '',
  numberOfBeds: 1,
  checkIn: '',
  checkOut: '',
  notes: '',
};

export function BookingForm({ apartments = [], onSuccess }) {
  const [form, setForm] = useState(() => ({
    ...initialState,
    apartmentId: apartments[0]?.id ?? '',
  }));
  const [status, setStatus] = useState('idle');
  const [message, setMessage] = useState('');

  useEffect(() => {
    setForm((prev) => ({ ...prev, apartmentId: apartments[0]?.id ?? prev.apartmentId }));
  }, [apartments]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus('submitting');
    setMessage('');
    try {
      const payload = {
        ...form,
        numberOfBeds: Number.parseInt(form.numberOfBeds, 10) || 1,
      };
      await apiClient.createBooking(payload);
      setStatus('success');
      setMessage('Booking request received. Our concierge will reach out shortly.');
      setForm({ ...initialState, apartmentId: apartments[0]?.id ?? '' });
      onSuccess?.();
    } catch (error) {
      setStatus('error');
      setMessage(error.message ?? 'Unable to submit booking.');
    }
  };

  const isSubmitting = status === 'submitting';

  return (
    <form className="form-grid form-grid--two" onSubmit={handleSubmit}>
      <div>
        <label className="heading-eyebrow" htmlFor="apartmentId">Apartment Type</label>
        <select
          id="apartmentId"
          name="apartmentId"
          className="select-field"
          value={form.apartmentId}
          onChange={handleChange}
          required
        >
          {apartments.map((apartment) => (
            <option key={apartment.id} value={apartment.id}>
              {apartment.name}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="heading-eyebrow" htmlFor="numberOfBeds">Guests / Suites</label>
        <input
          id="numberOfBeds"
          type="number"
          min="1"
          name="numberOfBeds"
          className="input-field"
          value={form.numberOfBeds}
          onChange={handleChange}
        />
      </div>

      <div>
        <label className="heading-eyebrow" htmlFor="guestName">Guest Name</label>
        <input
          id="guestName"
          name="guestName"
          className="input-field"
          value={form.guestName}
          onChange={handleChange}
          placeholder="Full name"
          required
        />
      </div>

      <div>
        <label className="heading-eyebrow" htmlFor="guestEmail">Email</label>
        <input
          id="guestEmail"
          name="guestEmail"
          type="email"
          className="input-field"
          value={form.guestEmail}
          onChange={handleChange}
          placeholder="you@example.com"
          required
        />
      </div>

      <div>
        <label className="heading-eyebrow" htmlFor="guestPhone">Phone</label>
        <input
          id="guestPhone"
          name="guestPhone"
          className="input-field"
          value={form.guestPhone}
          onChange={handleChange}
          placeholder="e.g. +254 700 000 000"
          required
        />
      </div>

      <div>
        <label className="heading-eyebrow" htmlFor="checkIn">Check-in</label>
        <input
          id="checkIn"
          type="date"
          name="checkIn"
          className="input-field"
          value={form.checkIn}
          onChange={handleChange}
          required
        />
      </div>

      <div>
        <label className="heading-eyebrow" htmlFor="checkOut">Check-out</label>
        <input
          id="checkOut"
          type="date"
          name="checkOut"
          className="input-field"
          value={form.checkOut}
          onChange={handleChange}
          required
        />
      </div>

      <div className="form-grid" style={{ gridColumn: '1 / -1' }}>
        <label className="heading-eyebrow" htmlFor="notes">Special Requests</label>
        <textarea
          id="notes"
          name="notes"
          className="textarea-field"
          value={form.notes}
          onChange={handleChange}
          placeholder="Let us know if you would like arrival rituals, a private chef, or curated excursions."
        />
      </div>

      <div style={{ gridColumn: '1 / -1', display: 'grid', gap: '0.75rem' }}>
        <button type="submit" className="button button--primary" disabled={isSubmitting}>
          {isSubmitting ? 'Checking availability...' : 'Check Availability'}
        </button>
        {message ? (
          <p style={{ fontSize: '0.85rem', color: status === 'error' ? '#b91c1c' : 'var(--brand-muted)' }}>
            {message}
          </p>
        ) : null}
      </div>
    </form>
  );
}
