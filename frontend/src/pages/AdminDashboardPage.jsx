import { useMemo, useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useAsync } from '../hooks/useAsync.js';
import { apiClient } from '../lib/apiClient.js';
import { useAuth } from '../context/AuthContext.jsx';

function formatDate(value) {
  return new Date(value).toLocaleDateString('en-KE', { day: 'numeric', month: 'short', year: 'numeric' });
}

function calcStats(bookings = []) {
  const today = new Date();
  const toMs = (date) => new Date(date).getTime();
  const confirmed = bookings.filter((booking) => booking.status === 'confirmed');
  const pending = bookings.filter((booking) => booking.status === 'pending');
  const arrivingSoon = confirmed.filter((booking) => toMs(booking.checkIn) >= today.getTime());
  return {
    total: bookings.length,
    confirmed: confirmed.length,
    pending: pending.length,
    arrivingSoon: arrivingSoon.length,
  };
}

export function AdminDashboardPage() {
  const { user, logout } = useAuth();
  const { data: bookings, loading, error, refresh } = useAsync(() => apiClient.listBookings(), []);
  const [statusMessage, setStatusMessage] = useState('');

  if (!user) {
    return <Navigate to="/admin/login" replace />;
  }

  const stats = useMemo(() => calcStats(bookings), [bookings]);

  const handleStatusUpdate = async (bookingId, updates) => {
    try {
      await apiClient.updateBooking(bookingId, updates);
      setStatusMessage('Booking updated.');
      refresh();
    } catch (err) {
      setStatusMessage(err.message ?? 'Unable to update booking.');
    }
  };

  return (
    <section className="section">
      <div className="section__inner" style={{ display: 'grid', gap: '2.5rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <span className="heading-eyebrow">Admin Overview</span>
            <h1 className="heading-highlight" style={{ marginTop: '1rem' }}>Welcome back, {user.email}</h1>
          </div>
          <button type="button" className="button" style={{ borderColor: 'rgba(0,46,60,0.2)' }} onClick={logout}>
            Log out
          </button>
        </div>

        <div className="stat-grid">
          <div className="stat-card">
            <div className="stat-card__value">{stats.total}</div>
            <div className="stat-card__label">Total Bookings</div>
          </div>
          <div className="stat-card">
            <div className="stat-card__value">{stats.confirmed}</div>
            <div className="stat-card__label">Confirmed</div>
          </div>
          <div className="stat-card">
            <div className="stat-card__value">{stats.pending}</div>
            <div className="stat-card__label">Pending</div>
          </div>
          <div className="stat-card">
            <div className="stat-card__value">{stats.arrivingSoon}</div>
            <div className="stat-card__label">Arrivals 7 Days</div>
          </div>
        </div>

        {statusMessage ? (
          <p className="text-muted" style={{ color: 'var(--brand-teal)' }}>{statusMessage}</p>
        ) : null}

        {loading ? <p className="text-muted">Loading bookings...</p> : null}
        {error ? <p className="text-muted">{error.message}</p> : null}

        {!loading && !error ? (
          <div style={{ display: 'grid', gap: '1.5rem' }}>
            {bookings?.map((booking) => (
              <article key={booking.id} style={{ borderRadius: '24px', padding: '1.75rem', background: 'white', boxShadow: 'var(--shadow-soft)', display: 'grid', gap: '1rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
                  <div>
                    <h3 style={{ fontFamily: 'var(--display-font)', fontSize: '1.4rem' }}>{booking.apartmentName}</h3>
                    <p className="text-muted" style={{ fontSize: '0.9rem' }}>Guest: {booking.guestName} · {booking.guestEmail}</p>
                  </div>
                  <div className="badge">{booking.status}</div>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.5rem', fontSize: '0.9rem', color: 'var(--brand-muted)' }}>
                  <span>Check-in: {formatDate(booking.checkIn)}</span>
                  <span>Check-out: {formatDate(booking.checkOut)}</span>
                  <span>Suites: {booking.numberOfBeds}</span>
                  <span>Amount: KES {booking.amount.toLocaleString('en-KE')}</span>
                </div>
                <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                  <label>
                    <span className="heading-eyebrow" style={{ display: 'block', marginBottom: '0.5rem' }}>Status</span>
                    <select
                      className="select-field"
                      value={booking.status}
                      onChange={(event) => handleStatusUpdate(booking.id, { status: event.target.value })}
                    >
                      <option value="pending">Pending</option>
                      <option value="confirmed">Confirmed</option>
                      <option value="cancelled">Cancelled</option>
                    </select>
                  </label>
                  <label>
                    <span className="heading-eyebrow" style={{ display: 'block', marginBottom: '0.5rem' }}>Payment</span>
                    <select
                      className="select-field"
                      value={booking.paymentStatus}
                      onChange={(event) => handleStatusUpdate(booking.id, { paymentStatus: event.target.value })}
                    >
                      <option value="pending">Pending</option>
                      <option value="verified">Verified</option>
                      <option value="failed">Failed</option>
                    </select>
                  </label>
                </div>
              </article>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
