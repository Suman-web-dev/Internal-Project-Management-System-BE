import { socketAuth } from '../middleware/auth.js';

const setupSocket = (io) => {
  io.use(socketAuth);

  io.on('connection', (socket) => {
    console.log(`User connected: ${socket.user.name} (${socket.user.id})`);

    socket.on('joinProject', (projectId) => {
      socket.join(`project:${projectId}`);
      console.log(`User ${socket.user.name} joined project ${projectId}`);
    });

    socket.on('leaveProject', (projectId) => {
      socket.leave(`project:${projectId}`);
      console.log(`User ${socket.user.name} left project ${projectId}`);
    });

    socket.on('disconnect', () => {
      console.log(`User disconnected: ${socket.user.name}`);
    });
  });
};

export default setupSocket;
