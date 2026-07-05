const express = require('express');
const cors = require('cors');

const authRoutes = require('./routes/auths');
const queueRoutes = require('./routes/queues');
const tokenRoutes = require('./routes/tokens');
const analyticsRoutes = require('./routes/analytics');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/queues', queueRoutes);
app.use('/api/tokens', tokenRoutes);
app.use('/api/analytics', analyticsRoutes);

module.exports = app;