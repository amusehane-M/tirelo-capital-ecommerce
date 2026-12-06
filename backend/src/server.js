import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { initializeDatabase } from './config/db.js';

import authRoutes from './routes/authRoutes.js';
import productRoutes from './routes/productRoutes.js';
import orderRoutes from './routes/orderRoutes.js';
import creditRoutes from './routes/creditRoutes.js';
import adminRoutes from './routes/adminRoutes.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Ensure uploads directory exists
const uploadsDir = path.resolve(__dirname, '../uploads');
fs.mkdirSync(uploadsDir, { recursive: true });

// Initialize SQLite database & seed data
initializeDatabase();

const app = express();
app.use(helmet({ crossOriginResourcePolicy: false }));
app.use(cors({ origin: process.env.CORS_ORIGIN || '*' }));
app.use(express.json({ limit: '10mb' }));
app.use('/uploads', express.static(uploadsDir));

// Root status route
app.get('/', (req, res) => {
  res.json({
    service: 'TT UNIK IT SOLUTIONS & Tirelo Capital API',
    status: 'OK',
    health: '/api/v1/health',
    routes: [
      '/api/v1/auth',
      '/api/v1/products',
      '/api/v1/orders',
      '/api/v1/credit',
      '/api/v1/admin'
    ]
  });
});

// Health check
app.get('/api/v1/health', (req, res) => {
  res.json({
    status: 'OK',
    platform: 'TT UNIK IT SOLUTIONS & Tirelo Capital API',
    timestamp: new Date().toISOString()
  });
});

// Mount Versioned REST API Routes
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/products', productRoutes);
app.use('/api/v1/orders', orderRoutes);
app.use('/api/v1/credit', creditRoutes);
app.use('/api/v1/admin', adminRoutes);

// 404 fallback for unmatched routes
app.use((req, res) => {
  res.status(404).json({
    error: `Route not found: ${req.method} ${req.originalUrl}`,
    health: '/api/v1/health'
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`TT UNIK Backend API running on http://localhost:${PORT}`);
});