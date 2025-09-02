// const express = require('express');
// const http = require('http');
// const socketIo = require('socket.io');
// const cors = require('cors');
// const si = require('systeminformation');
// const mongoose = require('mongoose');
// const jwt = require('jsonwebtoken');
// require('dotenv').config();
// const path = require('path');

// const authRoutes = require('./routes/authRoutes');
// const analyticsRoutes = require('./routes/analytics');
// const logDNSRequest = require('./utils/logDNSRequest');
// const UserAnalytics = require('./models/UserAnalytics');

// const app = express();
// app.use(cors());
// app.use(express.json());

// app.use('/api/auth', authRoutes);
// app.use('/api/analytics', analyticsRoutes);

// // MongoDB
// mongoose.connect(process.env.MONGO_URI)
//   .then(() => console.log('✅ MongoDB connected'))
//   .catch(err => console.error('❌ MongoDB connection error:', err));

// const server = http.createServer(app);
// const io = socketIo(server, {
//   cors: {
//     origin: ["http://localhost:3000", "http://localhost:5173"],
//     methods: ["GET", "POST"],
//     credentials: true
//   }
// });

// // socket auth
// io.use((socket, next) => {
//   const token = socket.handshake.auth?.token;
//   if (!token) {
//     console.warn('Socket auth failed: no token provided (socket id:', socket.id, ')');
//     return next(new Error('No token provided'));
//   }
//   try {
//     const decoded = jwt.verify(token, process.env.JWT_SECRET);
//     socket.userId = decoded.id;
//     console.log(`✔️ Socket auth succeeded for socket ${socket.id} -> user ${socket.userId}`);
//     next();
//   } catch (err) {
//     console.warn('Socket auth failed: invalid token for socket', socket.id);
//     next(new Error('Invalid token'));
//   }
// });

// // system stats emit
// const emitSystemStats = async () => {
//   try {
//     const cpuLoad = await si.currentLoad();
//     const mem = await si.mem();
//     const net = await si.networkStats();
//     io.emit('systemStats', {
//       cpu: cpuLoad.currentLoad.toFixed(1),
//       memory: ((mem.used / mem.total) * 100).toFixed(1),
//       network: (net[0]?.tx_sec / 1024 / 1024).toFixed(2),
//     });
//   } catch (error) {
//     console.error('❌ Failed to fetch system stats:', error);
//   }
// };
// setInterval(emitSystemStats, 2000);

// // per-user stats
// io.on('connection', async (socket) => {
//   console.log(`🟢 Client ${socket.id} connected for user ${socket.userId}`);
//   const room = socket.userId.toString();
//   socket.join(room);

//   // Emit current total clients in this room
//   const emitTotalClients = () => {
//     const totalClients = io.sockets.adapter.rooms.get(room)?.size || 0;
//     io.to(room).emit('totalClients', totalClients);
//     console.log(`Total clients in room ${room}:`, totalClients); // debug
//   };

//   emitTotalClients(); // emit on connect

//   // Always cast to ObjectId when querying by userId
//   const userObjectId = new mongoose.Types.ObjectId(socket.userId);
//   const existingAnalytics = await UserAnalytics.findOne({ userId: userObjectId });

//   if (existingAnalytics) {
//     io.to(room).emit('initialAnalytics', existingAnalytics);
//   }

//   let lastTotalRequests = existingAnalytics?.totalRequests || 0;

//   const rpsInterval = setInterval(async () => {
//     const userAnalytics = await UserAnalytics.findOne({ userId: userObjectId });
//     if (!userAnalytics) return;

//     const rps = userAnalytics.totalRequests - lastTotalRequests;
//     lastTotalRequests = userAnalytics.totalRequests;

//     io.to(room).emit('requestsPerSecond', rps);
//   }, 1000);

//   socket.on('dnsRequest', async ({ domain, responseTime, trend, status = 'success', clientIP }) => {
//     const bandwidth = Math.floor(Math.random() * (500 - 50 + 1) + 50);

//     const updatedAnalytics = await logDNSRequest({
//       userId: socket.userId,
//       domain,
//       status,
//       responseTime,
//       clientIP
//     });

//     io.to(room).emit('bandwidthUsage', {
//       bandwidth,
//       time: new Date().toLocaleTimeString(),
//     });

//     if (typeof responseTime === 'number') {
//       io.to(room).emit('averageResponseTime', responseTime);
//     }

//     io.to(room).emit('dnsQueryLog', {
//       domain,
//       requests: 1,
//       response: `${responseTime}ms`,
//       status,
//       trend: Number(trend || 0),
//     });

//     if (updatedAnalytics) {
//       io.to(room).emit('analyticsUpdate', updatedAnalytics);
//     }
//   });

//   socket.on('disconnect', () => {
//     console.log(`🔴 Client ${socket.id} disconnected for user ${socket.userId}`);
//     clearInterval(rpsInterval);
//     emitTotalClients(); // emit updated clients on disconnect
//   });
// });


// app.use(express.static(path.join(__dirname, '../client/dist')));
// app.get(/^\/(?!api).*/, (req, res) => res.sendFile(path.join(__dirname, '../client/dist/index.html')));

// const PORT = process.env.PORT || 8000;
// server.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));

const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const cors = require('cors');
const si = require('systeminformation');
const mongoose = require('mongoose');
const jwt = require('jsonwebtoken');
require('dotenv').config();
const path = require('path');

const authRoutes = require('./routes/authRoutes');
const analyticsRoutes = require('./routes/analytics');
const logDNSRequest = require('./utils/logDNSRequest');
const UserAnalytics = require('./models/UserAnalytics');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/analytics', analyticsRoutes);

// MongoDB
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log('✅ MongoDB connected'))
  .catch((err) => console.error('❌ MongoDB connection error:', err));

const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: ['http://localhost:3000', 'http://localhost:5173'],
    methods: ['GET', 'POST'],
    credentials: true,
  },
});

// Make io globally accessible
global.io = io;

// Socket auth via JWT
io.use((socket, next) => {
  const token = socket.handshake.auth?.token;
  if (!token) return next(new Error('No token provided'));
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    socket.userId = decoded.id;
    next();
  } catch (err) {
    next(new Error('Invalid token'));
  }
});

// Emit system stats globally
const emitSystemStats = async () => {
  try {
    const cpuLoad = await si.currentLoad();
    const mem = await si.mem();
    const net = await si.networkStats();
    io.emit('systemStats', {
      cpu: Number(cpuLoad.currentLoad.toFixed(1)),
      memory: Number(((mem.used / mem.total) * 100).toFixed(1)),
      network: Number(((net?.[0]?.tx_sec || 0) / 1024 / 1024).toFixed(2)),
    });
  } catch (error) {
    console.error('❌ Failed to fetch system stats:', error);
  }
};
setInterval(emitSystemStats, 2000);

// Track todaysClients in-memory (per day)
let todayDate = new Date().toISOString().split("T")[0];
let todaysClients = 0;

// Reset at midnight
setInterval(() => {
  const currentDate = new Date().toISOString().split("T")[0];
  if (currentDate !== todayDate) {
    todayDate = currentDate;
    todaysClients = 0;
    console.log("🔄 Reset todaysClients at midnight");
  }
}, 60000); // check every minute

// Per-user socket handling
io.on('connection', async (socket) => {
  try {
    const room = socket.userId.toString();
    const userObjectId = new mongoose.Types.ObjectId(socket.userId);
    socket.join(room);

    console.log(`🟢 Client ${socket.id} connected for user ${socket.userId}`);

    // ---- update counts ----
    todaysClients += 1;
    const activeClients = io.sockets.adapter.rooms.get(room)?.size || 0;

    io.to(room).emit("clientStats", {
      activeClients,
      todaysClients,
    });

    // ---- increment DB activeClients ----
    await UserAnalytics.findOneAndUpdate(
      { userId: userObjectId },
      { $inc: { activeClients: 1, todaysClients: 1 } }, // track both in DB too
      { upsert: true, new: true }
    );

    // ---- initial analytics ----
    const existingAnalytics = await UserAnalytics.findOne({ userId: userObjectId });
    if (existingAnalytics) {
      io.to(room).emit('initialAnalytics', existingAnalytics);
    }

    // ---- requests per second tracking ----
    let lastTotalRequests = existingAnalytics?.totalRequests || 0;
    const rpsInterval = setInterval(async () => {
      try {
        const userAnalytics = await UserAnalytics.findOne({ userId: userObjectId });
        if (!userAnalytics) return;

        const currentTotal = userAnalytics.totalRequests || 0;
        const rps = Math.max(0, currentTotal - lastTotalRequests);
        lastTotalRequests = currentTotal;

        io.to(room).emit('requestsPerSecond', rps);
      } catch (e) {
        console.error('RPS interval error:', e?.message || e);
      }
    }, 1000);

    // ---- handle DNS requests ----
    socket.on('dnsRequest', async ({ domain, queryType = 'A', responseTime, trend, status = 'success', clientIP }) => {
      try {
        const bandwidth = Math.floor(Math.random() * (500 - 50 + 1) + 50);

        const updatedAnalytics = await logDNSRequest({
          userId: socket.userId,
          domain,
          queryType,
          status,
          responseTime,
          clientIP,
        });

        io.to(room).emit('bandwidthUsage', {
          bandwidth,
          time: new Date().toLocaleTimeString(),
        });

        if (typeof responseTime === 'number') {
          io.to(room).emit('averageResponseTime', responseTime);
        }

        io.to(room).emit('dnsQueryLog', {
          domain,
          queryType,
          requests: 1,
          response: `${responseTime}ms`,
          status,
          trend: Number(trend || 0),
          clientIP,
          timestamp: new Date(),
        });

        if (updatedAnalytics) {
          io.to(room).emit('analyticsUpdate', updatedAnalytics);
        }
      } catch (err) {
        console.error('dnsRequest handler error:', err?.message || err);
      }
    });

    // ---- disconnect ----
    socket.on('disconnect', async () => {
      console.log(`🔴 Client ${socket.id} disconnected for user ${socket.userId}`);
      clearInterval(rpsInterval);

      try {
        await UserAnalytics.findOneAndUpdate(
          { userId: userObjectId },
          { $inc: { activeClients: -1 } }
        );
      } catch (e) {
        console.error('Failed to decrement activeClients:', e?.message || e);
      }

      const activeClientsAfter = io.sockets.adapter.rooms.get(room)?.size || 0;
      io.to(room).emit("clientStats", {
        activeClients: activeClientsAfter,
        todaysClients, // do not decrement
      });
    });

  } catch (e) {
    console.error('Connection handler error:', e?.message || e);
  }
});

// Static (Vite/CRA build)
app.use(express.static(path.join(__dirname, '../client/dist')));
app.get(/^\/(?!api).*/, (req, res) =>
  res.sendFile(path.join(__dirname, '../client/dist/index.html'))
);

const PORT = process.env.PORT || 8000;
server.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
