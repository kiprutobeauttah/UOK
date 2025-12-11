import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import pool from './db/connection.js';

// Import routes
import programsRouter from './routes/programs.js';
import unitsRouter from './routes/units.js';
import studentsRouter from './routes/students.js';
import staffRouter from './routes/staff.js';
import announcementsRouter from './routes/announcements.js';
import newsRouter from './routes/news.js';
import libraryRouter from './routes/library.js';
import calendarRouter from './routes/calendar.js';
import authRouter from './routes/auth.js';
import applicationsRouter from './routes/applications.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Root route - API documentation
app.get('/', (req, res) => {
  res.json({
    name: 'University of Kenya - Campus Management API',
    version: '1.0.0',
    description: 'Backend API for the campus management system',
    endpoints: {
      health: '/api/health',
      authentication: '/api/auth',
      programs: '/api/programs',
      units: '/api/units',
      students: '/api/students',
      staff: '/api/staff',
      announcements: '/api/announcements',
      news: '/api/news',
      library: '/api/library',
      calendar: '/api/calendar',
      applications: '/api/applications'
    },
    frontend: 'http://localhost:5174',
    database: 'CockroachDB'
  });
});

// Health check
app.get('/api/health', async (req, res) => {
  try {
    await pool.query('SELECT 1');
    res.json({ status: 'ok', database: 'connected', timestamp: new Date().toISOString() });
  } catch (error) {
    res.status(500).json({ status: 'error', database: 'disconnected', error: error.message });
  }
});

// Routes
app.use('/api/auth', authRouter);
app.use('/api/programs', programsRouter);
app.use('/api/units', unitsRouter);
app.use('/api/students', studentsRouter);
app.use('/api/staff', staffRouter);
app.use('/api/announcements', announcementsRouter);
app.use('/api/news', newsRouter);
app.use('/api/library', libraryRouter);
app.use('/api/calendar', calendarRouter);
app.use('/api/applications', applicationsRouter);

// Handle undefined API routes
app.use('/api/*', (req, res) => {
  res.status(404).json({ 
    error: 'API endpoint not found',
    path: req.path,
    method: req.method,
    availableEndpoints: [
      '/api/health',
      '/api/auth',
      '/api/programs',
      '/api/units',
      '/api/students',
      '/api/staff',
      '/api/announcements',
      '/api/news',
      '/api/library',
      '/api/calendar',
      '/api/applications'
    ]
  });
});

// Error handling
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
