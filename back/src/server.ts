import Fastify from 'fastify';
import cors from '@fastify/cors';
import { JsonPieceRepository } from './repositories/JsonPieceRepository';
import { PieceService } from './services/PieceService';
import { PieceController } from './controllers/PieceController';
import { pieceRoutes } from './routes/piece.routes';

const app = Fastify({ logger: true });

const pieceRepository = new JsonPieceRepository('data/pieces.json');
const pieceService = new PieceService(pieceRepository);
const pieceController = new PieceController(pieceService);

async function start() {
  await app.register(cors, { origin: true });

  app.get('/api/health', async () => {
    return { status: 'ok' };
  });

  pieceRoutes(app, pieceController);
  
  await app.listen({ port: 3000, host: '0.0.0.0' });
}

start();