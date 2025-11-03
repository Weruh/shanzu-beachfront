import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export function AdminLoginPage() {
  const navigate = useNavigate();
  const { user, login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState('');

  if (user) {
    return <Navigate to="/admin/dashboard" replace />;
  }

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus('loading');
    setError('');

    const trimmedEmail = email.trim();
    if (!trimmedEmail || password.length === 0) {
      setError('Email and password are required.');
      setStatus('idle');
      return;
    }

    try {
      await login(trimmedEmail, password);
      setEmail('');
      setPassword('');
      navigate('/admin/dashboard');
    } catch (err) {
      setError(err.message ?? 'Unable to login.');
    } finally {
      setStatus('idle');
    }
  };

  return (
    <section className="section">
      <div className="section__inner" style={{ maxWidth: '420px' }}>
        <span className="heading-eyebrow">Staff Portal</span>
        <h1 className="heading-highlight" style={{ marginTop: '1rem' }}>Sign in to dashboard</h1>
        <p className="text-muted" style={{ marginTop: '1.25rem' }}>
          Manage bookings, suites, and arrivals from one seaside console.
        </p>
        <form className="form-grid" style={{ marginTop: '2rem' }} onSubmit={handleSubmit}>
          <div>
            <label className="heading-eyebrow" htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              className="input-field"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </div>
          <div>
            <label className="heading-eyebrow" htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              className="input-field"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
          </div>
          <button type="submit" className="button button--primary" disabled={status === 'loading'}>
            {status === 'loading' ? 'Signing in...' : 'Sign In'}
          </button>
          {error ? <p className="text-muted" style={{ color: '#b91c1c' }}>{error}</p> : null}
        </form>
      </div>
    </section>
  );
}