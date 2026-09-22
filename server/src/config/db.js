const mongoose = require('mongoose');

let isConnected = false;
let useMemoryFallback = false;

const fs = require('fs');
const path = require('path');

const DATA_DIR = path.join(__dirname, '../../data');
const DATA_FILE = path.join(DATA_DIR, 'store.json');

// Ensure data directory exists
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

// In-Memory document store fallback for zero-config hackathon execution
let memoryStore = {
  agents: [],
  actionRequests: [],
  approvals: [],
  auditLogs: [],
  alerts: [],
  users: [],
  behaviorLogs: [],
};

// Try loading existing stored data
if (fs.existsSync(DATA_FILE)) {
  try {
    const raw = fs.readFileSync(DATA_FILE, 'utf8');
    memoryStore = { ...memoryStore, ...JSON.parse(raw) };
  } catch (e) {
    console.warn('[Database] Could not read existing store.json, initializing fresh store.');
  }
}

const saveStoreToDisk = () => {
  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify(memoryStore, null, 2), 'utf8');
  } catch (e) {
    // ignore
  }
};

const connectDB = async () => {
  const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/agent_security_gateway';
  try {
    mongoose.set('strictQuery', false);
    const conn = await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 2500,
    });
    isConnected = true;
    useMemoryFallback = false;
    console.log(`[Database] MongoDB Connected: ${conn.connection.host}`);
    return { isConnected: true, mode: 'mongodb' };
  } catch (err) {
    console.warn(`[Database] MongoDB connection failed (${err.message}).`);
    console.log(`[Database] Switching to High-Speed Embedded Store (Zero-Config Hackathon Mode). All features fully operational.`);
    isConnected = false;
    useMemoryFallback = true;
    return { isConnected: false, mode: 'memory' };
  }
};

const getStore = () => memoryStore;
const isMemoryMode = () => useMemoryFallback;

module.exports = {
  connectDB,
  getStore,
  isMemoryMode,
  saveStoreToDisk,
};
