const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const { PrismaClient } = require('@prisma/client');

const authRoutes = require('./routes/auth');
const userRoutes = require('./routes/users');
const socialAccountRoutes = require('./routes/socialAccounts');
const postRoutes = require('./routes/posts');
const leadRoutes = require('./routes/leads');
const pipelineRoutes = require('./routes/pipelines');
const landingPageRoutes = require('./routes/landingPages');
const affiliateLinkRoutes = require('./routes/affiliateLinks');
const bridgePageRoutes = require('./routes/bridgePages');
const complianceRoutes = require('./routes/compliance');
const analyticsRoutes = require('./routes/analytics');
const dashboardRoutes = require('./routes/dashboard');
const { errorHandler } = require('./middleware/errorHandler');

const prisma = new PrismaClient();
const app = express();

// Middleware
app.use(helmet({ contentSecurityPolicy: false }));
app.use(cors());
app.use(morgan('combined'));
app.use(express.json({ limit: '10mb' }));

// Make prisma available to routes
app.use((req, res, next) => {
    req.prisma = prisma;
    next();
});

// Health check
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/social-accounts', socialAccountRoutes);
app.use('/api/posts', postRoutes);
app.use('/api/leads', leadRoutes);
app.use('/api/pipelines', pipelineRoutes);
app.use('/api/landing-pages', landingPageRoutes);
app.use('/api/affiliate-links', affiliateLinkRoutes);
app.use('/api/bridge-pages', bridgePageRoutes);
app.use('/api/compliance', complianceRoutes);
app.use('/api/analytics', analyticsRoutes);
app.use('/api/dashboard', dashboardRoutes);

// Error handler
app.use(errorHandler);

const PORT = process.env.PORT || 4000;
app.listen(PORT, '0.0.0.0', () => {
    console.log(`SMOS API running on port ${PORT}`);
});

module.exports = app;
