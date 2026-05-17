import { Server } from 'socket.io';
import { env, isDevelopment } from '../config/env.js';
import { getCurrentQueue, getQueueStats, serializeQueue } from '../services/queueService.js';

let ioInstance = null;

const corsOrigin = (origin, callback) => {
  if (!origin || isDevelopment || env.allowedOrigins.includes(origin)) {
    callback(null, true);
    return;
  }

  callback(new Error('Socket origin not allowed by CORS'));
};

export const initSocket = (httpServer) => {
  ioInstance = new Server(httpServer, {
    cors: {
      origin: corsOrigin,
      credentials: true
    }
  });

  ioInstance.on('connection', async (socket) => {
    socket.on('join:admin', () => {
      socket.join('admins');
    });

    socket.on('join:user', (userId) => {
      if (userId) {
        socket.join(`user:${userId}`);
      }
    });

    socket.emit('queue:stats', await getQueueStats());
    socket.emit('queue:current', serializeQueue(await getCurrentQueue()));
  });

  return ioInstance;
};

export const getIO = () => ioInstance;

export const emitDashboardSnapshot = async () => {
  if (!ioInstance) {
    return;
  }

  ioInstance.emit('queue:stats', await getQueueStats());
  ioInstance.emit('queue:current', serializeQueue(await getCurrentQueue()));
};

export const emitQueueEvent = async (eventName, queue) => {
  if (!ioInstance) {
    return;
  }

  const payload = serializeQueue(queue);
  ioInstance.emit(eventName, payload);
  ioInstance.emit('queues:updated', payload);

  if (payload?.user?._id) {
    ioInstance.to(`user:${payload.user._id}`).emit(eventName, payload);
  }

  await emitDashboardSnapshot();
};

