import { Server } from 'socket.io';
import { createClient } from 'redis';
import { createAdapter } from '@socket.io/redis-adapter';
import setupSocket from './socketHandler.js';

const createSocketServer = async (httpServer) => {
  const io = new Server(httpServer, {
    cors: {
      origin: '*',
      methods: ['GET', 'POST'],
    },
  });

 const pubClient = createClient({
  url: process.env.REDIS_URL,   // ✅ use full URL with default user
});
const subClient = pubClient.duplicate();

  
  await Promise.all([pubClient.connect(), subClient.connect()]);
  
  io.adapter(createAdapter(pubClient, subClient));

  setupSocket(io);

  return io;
};

export default createSocketServer;
