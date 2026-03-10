import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { registerUser } from '../utils/api';
import PasswordStrength from '../components/PasswordStrength';
import '../styles/auth.css';

const Register = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [form,    setForm]    = useState({ name: '', email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(''); setSuccess('');
    setLoading(true);
    try {
      const { data } = await registerUser(form);
      setSuccess(data.message);
      setTimeout(() => {
        login(data.user, data.token);
        navigate('/dashboard');
      }, 1500);
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.');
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

        <h1 className="auth-title">Create account</h1>
        <p className="auth-subtitle">Sign up and get a welcome email instantly.</p>

        {error   && <div className="alert alert-error">⚠️ {error}</div>}
        {success && <div className="alert alert-success">✅ {success}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Full Name</label>
            <input
              type="text" name="name" placeholder="John Doe"
              value={form.name} onChange={handleChange} required
            />
          </div>
          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email" name="email" placeholder="john@example.com"
              value={form.email} onChange={handleChange} required
            />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input
              type="password" name="password" placeholder="Min 6 characters"
              value={form.password} onChange={handleChange} required
            />
            <PasswordStrength password={form.password} />
          </div>

          <button type="submit" className="btn-primary" disabled={loading}>
            {loading && <span className="spinner">⟳ </span>}
            {loading ? 'Creating account...' : 'Create Account →'}
          </button>
        </form>

        <p className="auth-footer">
          Already have an account?{' '}
          <Link to="/login" className="auth-link">Sign in</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
