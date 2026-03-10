import { useState } from 'react';
import { Link } from 'react-router-dom';
import { forgotPassword } from '../utils/api';
import '../styles/auth.css';

const ForgotPassword = () => {
  const [email,   setEmail]   = useState('');
  const [loading, setLoading] = useState(false);
  const [sent,    setSent]    = useState(false);
  const [error,   setError]   = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await forgotPassword({ email });
      setSent(true);
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // ── Success state ──────────────────────────────────────────────
  if (sent) {
    return (
      <div className="auth-container">
        <div className="auth-card" style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '56px', marginBottom: '16px' }}>📬</div>
          <h1 className="auth-title">Check your inbox!</h1>
          <p className="auth-subtitle">
            A reset link was sent to{' '}
            <strong style={{ color: '#818cf8' }}>{email}</strong>.
            <br />The link expires in <strong>10 minutes</strong>.
          </p>
          <div className="alert alert-success">✅ Password reset email sent!</div>
          <Link to="/login">
            <button className="btn-primary">← Back to Login</button>
          </Link>
        </div>
      </div>
    );
  }

  // ── Form state ────────────────────────────────────────────────
  return (
    <div className="auth-container">
      <div className="auth-card">

        <div className="auth-logo">
          <div className="logo-icon">🔐</div>
          <span className="logo-text">MERN<span className="logo-accent">Auth</span></span>
        </div>

        <div style={{ fontSize: '40px', marginBottom: '12px' }}>🔑</div>
        <h1 className="auth-title">Forgot password?</h1>
        <p className="auth-subtitle">Enter your email and we'll send a reset link.</p>

        {error && <div className="alert alert-error">⚠️ {error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email" placeholder="john@example.com"
              value={email} onChange={(e) => setEmail(e.target.value)} required
            />
          </div>

          <button type="submit" className="btn-primary" disabled={loading}>
            {loading && <span className="spinner">⟳ </span>}
            {loading ? 'Sending link...' : 'Send Reset Link →'}
          </button>
        </form>

        <p className="auth-footer">
          <Link to="/login" className="auth-link">← Back to Login</Link>
        </p>
      </div>
    </div>
  );
};

export default ForgotPassword;
