// Express app setup

const express = require('express');
const morgan = require('morgan');
const cors = require('cors');

const meRouter = require('./routes/me.route');

const app = express();

// Middlewares
app.use(cors()); // Allow cross-origin for testing; configure origin in production if needed
app.use(express.json());
app.use(morgan('dev'));

// Routes
app.use('/', meRouter);

// Basic health-check
app.get('/health', (_req, res) => {
    res.json({ status: 'ok' });
});

module.exports = app;
