require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { validateEnv } = require('./config/env');
const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('./config/swagger');

let envConfig;
try {
  envConfig = validateEnv();
} catch (err) {
  console.error('Konfigurasi server tidak valid:', err.message);
  process.exit(1);
}

const pool = require('./config/db');
const { uploadRoot } = require('./middlewares/uploadMiddleware');
const { notFoundHandler, errorHandler } = require('./middlewares/errorHandler');
const { requestLogger } = require('./middlewares/requestLogger');
const {
  securityHeaders,
  noStoreHeaders,
  createCorsOptions,
  createRateLimiter,
  handleSecurityError
} = require('./middlewares/securityMiddleware');
const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');
const categoryRoutes = require('./routes/categoryRoutes');
const tutorRoutes = require('./routes/tutorRoutes');
const scheduleRoutes = require('./routes/scheduleRoutes');
const bookingRoutes = require('./routes/bookingRoutes');
const paymentRoutes = require('./routes/paymentRoutes');
const reviewRoutes = require('./routes/reviewRoutes');
const adminRoutes = require('./routes/adminRoutes');

const app = express();

app.disable('x-powered-by');
if (envConfig.trustProxy) {
  app.set('trust proxy', 1);
}

app.use(securityHeaders);
app.use(requestLogger);
app.use(cors(createCorsOptions(envConfig.corsAllowedOrigins)));
app.use(express.json({ limit: envConfig.jsonBodyLimit }));
app.use(express.urlencoded({ extended: true, limit: envConfig.jsonBodyLimit }));
app.use('/uploads', express.static(uploadRoot));

const authRateLimiter = createRateLimiter({
  windowMs: envConfig.authRateLimitWindowMs,
  max: envConfig.authRateLimitMax
});

app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'API TutorApaAja berjalan'
  });
});

app.get('/health', async (req, res) => {
  const uptimeSeconds = Math.floor(process.uptime());
  const timestamp = new Date().toISOString();

  try {
    await pool.query('SELECT 1 AS ok');
    return res.status(200).json({
      success: true,
      message: 'Server dan koneksi database berjalan normal',
      data: {
        status: 'ok',
        database: 'connected',
        uptime_seconds: uptimeSeconds,
        timestamp
      }
    });
  } catch (err) {
    console.error('Health check database gagal:', err.message);
    return res.status(503).json({
      success: false,
      message: 'Koneksi database tidak tersedia',
      data: {
        status: 'error',
        database: 'disconnected',
        uptime_seconds: uptimeSeconds,
        timestamp
      }
    });
  }
});

app.use('/auth', noStoreHeaders, authRateLimiter, authRoutes);
app.use('/users', userRoutes);
app.use('/categories', categoryRoutes);
app.use('/tutors', tutorRoutes);
app.use('/schedules', scheduleRoutes);
app.use('/bookings', bookingRoutes);
app.use('/payments', paymentRoutes);
app.use('/reviews', reviewRoutes);
app.use('/admin', adminRoutes);

// Swagger UI Documentation
app.get('/api-docs.json', (req, res) => {
  res.json(swaggerSpec);
});

app.use(
  '/api-docs',
  swaggerUi.serve,
  swaggerUi.setup(swaggerSpec, {
    explorer: true,
    customCssUrl: 'https://unpkg.com/swagger-ui-dist@5/swagger-ui.css',
    customJs: [
      'https://unpkg.com/swagger-ui-dist@5/swagger-ui-bundle.js',
      'https://unpkg.com/swagger-ui-dist@5/swagger-ui-standalone-preset.js'
    ]
  })
);

app.use(notFoundHandler);
app.use(handleSecurityError);
app.use(errorHandler);

module.exports = app;

if (require.main === module) {
  const PORT = envConfig.port;
  const server = app.listen(PORT, () => {
    console.log(`Server TutorApaAja berjalan di port ${PORT}`);
  });

  let isShuttingDown = false;

  async function shutdown(signal) {
    if (isShuttingDown) {
      return;
    }
    isShuttingDown = true;
    console.log(`Menerima sinyal ${signal}, menutup server dan koneksi database...`);

    const forceExitTimer = setTimeout(() => {
      console.error('Batas waktu penutupan terlampaui, menghentikan proses secara paksa.');
      process.exit(1);
    }, 10000);
    forceExitTimer.unref();

    server.close(async (serverErr) => {
      if (serverErr) {
        console.error('Gagal menutup server HTTP:', serverErr.message);
      }

      try {
        await pool.end();
        console.log('Koneksi pool database berhasil ditutup.');
        clearTimeout(forceExitTimer);
        process.exit(serverErr ? 1 : 0);
      } catch (dbErr) {
        console.error('Gagal menutup pool database:', dbErr.message);
        clearTimeout(forceExitTimer);
        process.exit(1);
      }
    });

    if (typeof server.closeIdleConnections === 'function') {
      server.closeIdleConnections();
    }
  }

  process.on('SIGINT', () => shutdown('SIGINT'));
  process.on('SIGTERM', () => shutdown('SIGTERM'));
}