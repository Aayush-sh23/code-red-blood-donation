
require('dotenv').config();
const express = require('express');
const http = require('http');
const cors = require('cors');
const mongoose = require('mongoose');
const { Server } = require('socket.io');
const jwt = require('jsonwebtoken');

// Routes Import
const authRoutes = require('./routes/auth');
const donorRoutes = require('./routes/donor');
const hospitalRoutes = require('./routes/hospital');
const requestRoutes = require('./routes/request');

// App Setup - SABSE PEHLE
const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST']
  }
});

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connect
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB Connected Successfully 🩸'))
  .catch(err => {
    console.error('MongoDB Connection Error:', err);
    process.exit(1);
  });

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/donor', donorRoutes);
app.use('/api/hospital', hospitalRoutes);
app.use('/api/request', requestRoutes);

// Temporary Hospital Profile Route (working)
app.post('/api/hospital/profile', (req, res) => {
  console.log('Hospital Profile Request:', req.body);
  console.log('Token:', req.headers.authorization);

  // Temporary - no token check for testing
  res.json({
    success: true,
    message: 'Hospital profile saved successfully!',
    data: req.body
  });
});

// Socket.IO
const onlineUsers = new Map();

io.on('connection', (socket) => {
  console.log('User connected:', socket.id);

  socket.on('join', (userId) => {
    onlineUsers.set(userId, socket.id);
  });

  socket.on('disconnect', () => {
    for (let [userId, sid] of onlineUsers.entries()) {
      if (sid === socket.id) {
        onlineUsers.delete(userId);
        break;
      }
    }
  });
});

app.set('io', io);
app.set('onlineUsers', onlineUsers);

// Error Handler
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ success: false, msg: 'Server error' });
});

// 404
app.use('*', (req, res) => {
  res.status(404).json({ success: false, msg: 'Route not found' });
});
// Temporary Hospital Profile Save (no validation for testing)
app.post('/api/hospital/profile', (req, res) => {
  console.log('Hospital Profile Received:');
  console.log('Body:', req.body);
  console.log('Token:', req.headers.authorization);

  // Dummy success - accept any data
  res.json({
    success: true,
    message: 'Hospital profile saved successfully!',
    receivedData: req.body
  });
});
// Server Start
const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`🚀 CODE RED Server running on http://localhost:${PORT}`);
});