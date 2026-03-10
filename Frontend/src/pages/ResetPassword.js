import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { resetPassword } from '../utils/api';
import PasswordStrength from '../components/PasswordStrength';
import '../styles/auth.css';

const ResetPassword = () => {
  const { token } = useParams();   // /reset-password/:token
  const navigate  = useNavigate();
  const { login } = useAuth();

  const [form,    setForm]    = useState({ password: '', confirm: '' });
  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(''); setSuccess('');

    if (form.password !== form.confirm)
      return setError("Passwords don't match.");
    if (form.password.length < 6)
      return setError('Password must be at least 6 characters.');

    setLoading(true);
    try {
      const { data } = await resetPassword(token, { password: form.password });
      setSuccess('Password reset successful! Redirecting...');
      login(data.user, data.token);
      setTimeout(() => navigate('/dashboard'), 1500);
    } catch (err) {
      setError(err.response?.data?.message || 'Reset failed. Link may have expired.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">

        <div className="auth-logo">
          <div className="logo-icon">🔐</div>
          <span className="logo-text">MERN<span className="logo-accent">Auth</span></span>
        </div>

        <div style={{ fontSize: '40px', marginBottom: '12px' }}>🛡️</div>
        <h1 className="auth-title">Set new password</h1>
        <p className="auth-subtitle">Choose a strong password for your account.</p>

        {error   && <div className="alert alert-error">⚠️ {error}</div>}
        {success && <div className="alert alert-success">✅ {success}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>New Password</label>
            <input
              type="password" name="password" placeholder="Min 6 characters"
              value={form.password} onChange={handleChange} required
            />
            <PasswordStrength password={form.password} />
          </div>
          <div className="form-group">
            <label>Confirm Password</label>
            <input
              type="password" name="confirm" placeholder="Repeat password"
              value={form.confirm} onChange={handleChange} required
              style={{
                borderColor: form.confirm && form.password !== form.confirm
                  ? '#ef4444' : undefined,
              }}
            />
          </div>

          <button type="submit" className="btn-primary" disabled={loading}>
            {loading && <span className="spinner">⟳ </span>}
            {loading ? 'Resetting...' : 'Reset Password →'}
          </button>
        </form>

        <p className="auth-footer">
          <Link to="/login" className="auth-link">← Back to Login</Link>
        </p>
      </div>
    </div>
  );
};

export default ResetPassword;
