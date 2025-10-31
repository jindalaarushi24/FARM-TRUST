// server.js (
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const { connectDB } = require('./config/database');
const path = require('path');
const errorHandler = require('./middleware/errorHandler');
const { createServer } = require('http');
const { Server } = require('socket.io');

// Load environment variables
dotenv.config();

// Connect to database
connectDB();

const app = express();
const server = createServer(app);
const io = new Server(server, {
  cors: {
    origin: process.env.CLIENT_URL || "http://localhost:3000",
    methods: ["GET", "POST", "PUT"]
  }
});

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Static Files
app.use(express.static(path.join(__dirname, 'public')));

// ===== DEBUG LOGS FOR ROUTES =====
console.log('🧩 Loading routes...');

let blockchainRoutes, authRoutes, farmerRoutes, distributorRoutes, retailerRoutes, consumerRoutes;

try {
  blockchainRoutes = require('./routes/blockchain');
  console.log('✅ blockchainRoutes loaded successfully');
} catch (err) {
  console.error('❌ Error loading blockchainRoutes:', err.message);
}

try {
  authRoutes = require('./routes/auth');
  console.log('✅ authRoutes loaded successfully');
} catch (err) {
  console.error('❌ Error loading authRoutes:', err.message);
}

try {
  farmerRoutes = require('./routes/farmers');
  console.log('✅ farmerRoutes loaded successfully');
} catch (err) {
  console.error('❌ Error loading farmerRoutes:', err.message);
}

try {
  distributorRoutes = require('./routes/distributors');
  console.log('✅ distributorRoutes loaded successfully');
} catch (err) {
  console.error('❌ Error loading distributorRoutes:', err.message);
}

try {
  retailerRoutes = require('./routes/retailers');
  console.log('✅ retailerRoutes loaded successfully');
} catch (err) {
  console.error('❌ Error loading retailerRoutes:', err.message);
}

try {
  consumerRoutes = require('./routes/consumers');
  console.log('✅ consumerRoutes loaded successfully');
} catch (err) {
  console.error('❌ Error loading consumerRoutes:', err.message);
}

// Check what type each route is exporting
console.log('blockchainRoutes type:', typeof blockchainRoutes);
console.log('authRoutes type:', typeof authRoutes);
console.log('farmerRoutes type:', typeof farmerRoutes);
console.log('distributorRoutes type:', typeof distributorRoutes);
console.log('retailerRoutes type:', typeof retailerRoutes);
console.log('consumerRoutes type:', typeof consumerRoutes);

// ===== ROUTE MOUNTING =====
if (blockchainRoutes) app.use('/api/blockchain', blockchainRoutes);
if (authRoutes) app.use('/api/auth', authRoutes);
if (farmerRoutes) app.use('/api/farmers', farmerRoutes);
if (distributorRoutes) app.use('/api/distributors', distributorRoutes);
if (retailerRoutes) app.use('/api/retailers', retailerRoutes);
if (consumerRoutes) app.use('/api/consumers', consumerRoutes);

// Error Handler
app.use(errorHandler);

// Make io available to routes
app.set('io', io);

// ===== SOCKET.IO SETUP =====
io.on('connection', (socket) => {
  console.log('🟢 User connected:', socket.id);

  socket.on('join-shipment', (shipmentId) => {
    socket.join(shipmentId);
    console.log(`📦 User ${socket.id} joined shipment ${shipmentId}`);
  });

  socket.on('leave-shipment', (shipmentId) => {
    socket.leave(shipmentId);
    console.log(`🚪 User ${socket.id} left shipment ${shipmentId}`);
  });

  socket.on('disconnect', () => {
    console.log('🔴 User disconnected:', socket.id);
  });
});

// Root route
app.get('/', (req, res) => {
  res.json({ message: 'FarmTrust API is running...' });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

// ===== START SERVER =====
const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`🚀 Server running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
});

module.exports = app;
