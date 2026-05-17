import { io } from 'socket.io-client';
import { SOCKET_URL } from '../services/api.js';

export const createSocket = () =>
  io(SOCKET_URL, {
    transports: ['websocket'],
    autoConnect: true
  });

