import { useAuth } from '../context/AuthContext';
import '../styles/dashboard.css';

const stack = [
  { icon: '⚛️', name: 'React.js',   desc: 'Frontend UI'   },
  { icon: '🟢', name: 'Node.js',    desc: 'Runtime'       },
  { icon: '🚂', name: 'Express.js', desc: 'API framework' },
  { icon: '🍃', name: 'MongoDB',    desc: 'Database'      },
  { icon: '🔑', name: 'JWT',        desc: 'Auth tokens'   },
  { icon: '📧', name: 'Nodemailer', desc: 'Emails'        },
  { icon: '🔒', name: 'bcryptjs',   desc: 'Password hash' },
  { icon: '🎨', name: 'CSS',        desc: 'Styling'       },
];

const Dashboard = () => {
  const { user, logout } = useAuth();

  const joined = user?.createdAt
    ? new Date(user.createdAt).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
    : new Date().toLocaleDateString('en-US', { month: 'short', year: 'numeric' });

  return (
    <div className="dashboard">

      {/* Navbar */}
      <nav className="dash-nav">
        <div className="auth-logo">
          <div className="logo-icon">🔐</div>
          <span className="logo-text">MERN<span className="logo-accent">Auth</span></span>
        </div>
        <button className="btn-logout" onClick={logout}>Sign Out</button>
      </nav>

      <div className="dash-body">

        {/* Hero */}
        <div className="dash-hero">
          <div className="hero-emoji">👋</div>
          <h2>Welcome back, {user?.name}!</h2>
          <p className="hero-sub">You're securely authenticated. JWT token is active.</p>
          <div className="badge-row">
            <span className="badge badge-green">✅ Authenticated</span>
            <span className="badge badge-blue">🔐 JWT Secured</span>
            <span className="badge badge-yellow">📧 Welcome Email Sent</span>
          </div>
        </div>

        {/* Stats */}
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon">👤</div>
            <div className="stat-label">Name</div>
            <div className="stat-value">{user?.name}</div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">📧</div>
            <div className="stat-label">Email</div>
            <div className="stat-value small">{user?.email}</div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">📅</div>
            <div className="stat-label">Joined</div>
            <div className="stat-value">{joined}</div>
          </div>
        </div>

        {/* Tech Stack */}
        <div className="tech-card">
          <div className="tech-title">🏗️ Tech Stack Used</div>
          <div className="tech-grid">
            {stack.map((t) => (
              <div key={t.name} className="tech-item">
                <div className="tech-icon">{t.icon}</div>
                <div className="tech-name">{t.name}</div>
                <div className="tech-desc">{t.desc}</div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;
