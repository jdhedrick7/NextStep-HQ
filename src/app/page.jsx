'use client';

import { useState, useEffect } from 'react';
import Dashboard from '../components/Dashboard';

const AUTH_KEY = 'nextstep_hq_auth';
const AUTH_DURATION = 24 * 60 * 60 * 1000;

export default function Home() {
  const [authenticated, setAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem(AUTH_KEY);
    if (stored && Date.now() - parseInt(stored) < AUTH_DURATION) {
      setAuthenticated(true);
    }
    setLoading(false);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await fetch('/api/auth', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password }),
    });

    if (res.ok) {
      localStorage.setItem(AUTH_KEY, Date.now().toString());
      setAuthenticated(true);
    } else {
      const data = await res.json();
      if (res.status === 429) {
        setError(`LOCKED — ${data.retryAfterMinutes}m`);
      } else if (data.attemptsRemaining === 0) {
        setError('LOCKED');
      } else {
        setError(`DENIED — ${data.attemptsRemaining} LEFT`);
      }
      setPassword('');
      setTimeout(() => setError(''), 3000);
    }
  };

  if (loading) return null;

  if (!authenticated) {
    return (
      <div className="gate">
        <div className="gate-inner">
          <div className="gate-brand">NEXTSTEP</div>
          <div className="gate-label">Command Center</div>
          <form onSubmit={handleSubmit} className="gate-form">
            <div className="gate-field">
              <label className="gate-field-label">ACCESS CODE</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={`gate-input ${error ? 'gate-input-error' : ''}`}
                autoFocus
              />
              {error && <span className="gate-error">{error}</span>}
            </div>
            <button type="submit" className="gate-btn">AUTHENTICATE</button>
          </form>
        </div>
      </div>
    );
  }

  return <Dashboard />;
}
