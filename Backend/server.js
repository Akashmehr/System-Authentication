const express   = require('express');
const cors      = require('cors');
const dotenv    = require('dotenv');
const connectDB = require('./config/db');

dotenv.config();

const app = express();

// ── Connect Database ───────────────────────────────────────────
connectDB();

// ── Middleware ─────────────────────────────────────────────────
app.use(express.json());
app.use(cors({
  origin:      process.env.CLIENT_URL || 'http://localhost:3000',
  credentials: true,
}));

// ── Routes ─────────────────────────────────────────────────────
app.use('/api/auth', require('./routes/authRoutes'));

// ── Health Check ───────────────────────────────────────────────
app.get('/', (req, res) =>
  res.json({ success: true, message: 'MERN Auth API running 🚀' })
);

// ── 404 ────────────────────────────────────────────────────────
app.use((req, res) =>
  res.status(404).json({ success: false, message: 'Route not found' })
);

// ── Global Error Handler ───────────────────────────────────────
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ success: false, message: 'Internal server error' });
});

// ── Start ──────────────────────────────────────────────────────
const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>
  console.log(`✅ Server running → http://localhost:${PORT}`)
);
