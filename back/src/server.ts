import Fastify from 'fastify';
import cors from '@fastify/cors';

const app = Fastify({ logger: true });

async function start() {
  await app.register(cors, { origin: true });

  app.get('/api/health', async () => {
    return { status: 'ok' };
  });

  await app.listen({ port: 3000, host: '0.0.0.0' });
}

start();