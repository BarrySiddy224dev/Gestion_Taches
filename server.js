// server.js
require('dotenv').config(); // 1
const express = require('express'); // 2
const path = require('path'); // 3
const helmet = require('helmet'); // 4
const cors = require('cors'); // 5
const morgan = require('morgan'); // 6
const rateLimit = require('express-rate-limit'); // 7
const mongoSanitize = require('express-mongo-sanitize'); // 8
const xss = require('xss-clean'); // 9

const connectDB = require('./config/db'); // 10
const authRoutes = require('./routes/authRoutes'); // 11
const memberRoutes = require('./routes/memberRoutes'); // 12
const taskRoutes = require('./routes/taskRoutes'); // 13

const app = express(); // 14

// 15 - Middlewares de sécurité et parsing
app.use(helmet()); // protège en-têtes HTTP
app.use(cors()); // active CORS (configurable pour prod)
app.use(express.json()); // parse application/json
app.use(mongoSanitize()); // empêche les injections MongoDB (ex: $gt)
app.use(xss()); // protège contre les payloads XSS
app.use(morgan('dev')); // logs des requêtes en dev

// 16 - rate limiter (protéger endpoints)
const limiter = rateLimit({
  windowMs: (process.env.RATE_LIMIT_WINDOW_MINUTES || 15) * 60 * 1000,
  max: parseInt(process.env.RATE_LIMIT_MAX || '200', 10)
});
app.use(limiter);

// 17 - routes API
app.use('/api/auth', authRoutes);
app.use('/api/members', memberRoutes);
app.use('/api/tasks', taskRoutes);

// 18 - healthcheck
app.get('/health', (req, res) => res.json({ status: 'ok' }));

// 19 - connect to DB then start server
const PORT = process.env.PORT || 5001;
connectDB(process.env.MONGO_URI).then(() => {
  app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
  });
});
