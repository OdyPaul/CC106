import http from 'http';
import app from './app.js';
import { connectDB } from './config/db.js';
import { env } from './config/env.js';
import { seedCoreData } from './services/seedData.js';
import { initSocket } from './sockets/socket.js';

const startServer = async () => {
  await connectDB();
  await seedCoreData();

  const server = http.createServer(app);
  initSocket(server);

  server.listen(env.port, '0.0.0.0', () => {
    console.log(`Registrar Queue API running on http://0.0.0.0:${env.port}`);
  });
};

startServer();

