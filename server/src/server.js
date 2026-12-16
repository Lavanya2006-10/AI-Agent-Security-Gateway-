const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const fs = require('fs');
const path = require('path');

dotenv.config();

const { connectDB, isMemoryMode } = require('./config/db');
const { seedDatabase } = require('./seed/seedData');
const { Agent } = require('./models');

// Import routes
const authRoutes = require('./routes/authRoutes');
const agentRoutes = require('./routes/agentRoutes');
const gatewayRoutes = require('./routes/gatewayRoutes');
const requestRoutes = require('./routes/requestRoutes');
const approvalRoutes = require('./routes/approvalRoutes');
const auditRoutes = require('./routes/auditRoutes');
const alertRoutes = require('./routes/alertRoutes');
const statsRoutes = require('./routes/statsRoutes');
const simulatorRoutes = require('./routes/simulatorRoutes');
const settingsRoutes = require('./routes/settingsRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

// Middlewares
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'x-api-key'],
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Request logging middleware
app.use((req, res, next) => {
  if (!req.path.startsWith('/api/dashboard/stats')) {
    console.log(`[Gateway HTTP] ${req.method} ${req.path}`);
  }
  next();
});

// Mount Routes
app.use('/api/auth', authRoutes);
app.use('/api/agents', agentRoutes);
app.use('/api/gateway', gatewayRoutes);
app.use('/api/requests', requestRoutes);
app.use('/api/approvals', approvalRoutes);
app.use('/api/audit-logs', auditRoutes);
app.use('/api/alerts', alertRoutes);
app.use('/api/dashboard', statsRoutes);
app.use('/api/simulator', simulatorRoutes);
app.use('/api/settings', settingsRoutes);

// Health Check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ONLINE',
    service: 'AI Agent Security Gateway',
    timestamp: new Date().toISOString(),
    databaseMode: isMemoryMode() ? 'Embedded Memory Store' : 'MongoDB Connected',
    gatewayProtected: true,
  });
});

// Serve built React frontend in production (when client/dist exists)
const clientDistPath = path.join(__dirname, '../../client/dist');
if (fs.existsSync(clientDistPath)) {
  app.use(express.static(clientDistPath));
  app.get('*', (req, res) => {
    if (req.path.startsWith('/api')) {
      return res.status(404).json({ error: 'API route not found' });
    }
    return res.sendFile(path.join(clientDistPath, 'index.html'));
  });
}

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('[Server Error]', err);
  res.status(err.status || 500).json({
    error: err.message || 'Internal Server Error',
  });
});

// Initialize DB and launch server
const startServer = async () => {
  try {
    await connectDB();

    // Auto-seed if database is freshly started and has no agents
    const count = await Agent.countDocuments();
    if (count === 0) {
      console.log('[Server] No agent records detected. Auto-seeding initial enterprise demo dataset...');
      await seedDatabase();
    }

    app.listen(PORT, () => {
      console.log('====================================================');
      console.log(`🚀 AI Agent Security Gateway listening on port ${PORT}`);
      console.log(`🛡️  Subtitle: Secure • Monitor • Control • Trust`);
      console.log(`⚡ Mode: ${process.env.NODE_ENV || 'development'}`);
      console.log(`🔗 API Base: http://localhost:${PORT}/api`);
      console.log('====================================================');
    });
  } catch (error) {
    console.error('[Server] Failed to initialize server:', error);
  }
};

startServer();
