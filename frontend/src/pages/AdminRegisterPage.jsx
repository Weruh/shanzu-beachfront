import { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { apiClient } from '../lib/apiClient.js';

export function AdminRegisterPage() {
  const { user } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [status, setStatus] = useState('idle');
  const [message, setMessage] = useState('');

  if (!user) {
    return <Navigate to="/admin/login" replace />;
  }

  if (user.role !== 'admin') {
    return <Navigate to="/admin/dashboard" replace />;
  }

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus('loading');
    setMessage('');

    const trimmedEmail = email.trim();
    const trimmedPassword = password.trim();

    if (!trimmedEmail || !trimmedPassword) {
      setMessage('Email and password are required.');
      setStatus('idle');
      return;
    }

    try {
      await apiClient.registerUser(trimmedEmail, trimmedPassword);
      setMessage('User created successfully. Share credentials securely.');
      setEmail('');
      setPassword('');
    } catch (error) {
      setMessage(error.message ?? 'Unable to create user.');
    } finally {
      setStatus('idle');
    }
  };

  return (
    <section className="section">
      <div className="section__inner" style={{ maxWidth: '420px' }}>
        <span className="heading-eyebrow">Team Access</span>
        <h1 className="heading-highlight" style={{ marginTop: '1rem' }}>Invite a colleague</h1>
        <p className="text-muted" style={{ marginTop: '1.25rem' }}>
          Create staff login credentials for concierge and operations teammates.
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
            {status === 'loading' ? 'Creating...' : 'Create User'}
          </button>
          {message ? (
            <p className="text-muted" style={{ color: message.includes('success') ? 'var(--brand-teal)' : '#b91c1c' }}>
              {message}
            </p>
          ) : null}
        </form>
      </div>
    </section>
  );
}
