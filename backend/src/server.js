import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import morgan from 'morgan';
import cookieParser from 'cookie-parser';

import apartmentRoutes from './routes/apartmentRoutes.js';
import authRoutes from './routes/authRoutes.js';
import bookingRoutes from './routes/bookingRoutes.js';
import { ensureAdminSeed } from './services/authService.js';

const app = express();

const allowOrigins = (process.env.CLIENT_ORIGIN ?? 'http://localhost:5173')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(helmet());
app.use(cors({ origin: allowOrigins, credentials: true }));
app.use(morgan(process.env.NODE_ENV === 'production' ? 'combined' : 'dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.get('/api/status', (_req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    message: 'Shanzu backend is running.',
  });
});

app.use('/api/apartments', apartmentRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/bookings', bookingRoutes);

app.use((_req, res) => {
  res.status(404).json({ message: 'Route not found.' });
});

app.use((error, _req, res, _next) => {
  const status = error.status ?? 500;
  const payload = {
    message: error.message ?? 'Internal server error.',
  };
  if (process.env.NODE_ENV !== 'production') {
    payload.stack = error.stack;
  }
  console.error('[Error]', error);
  res.status(status).json(payload);
});

const port = Number.parseInt(process.env.PORT ?? '3000', 10);

ensureAdminSeed()
  .then(() => {
    app.listen(port, () => {
      console.log(`Shanzu backend listening on port ${port}`);
    });
  })
  .catch((error) => {
    console.error('Failed to seed initial data', error);
    process.exit(1);
  });

export default app;
