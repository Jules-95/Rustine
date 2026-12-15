import Fastify from "fastify";
import cors from "@fastify/cors";
import { JsonPieceRepository } from "./repositories/JsonPieceRepository";
import { PieceService } from "./services/PieceService";
import { PieceController } from "./controllers/PieceController";
import { pieceRoutes } from "./routes/piece.routes";
import { JsonUserRepository } from "./repositories/JsonUserRepository";
import { AuthService } from "./services/AuthService";
import { AuthController } from "./controllers/AuthController";
import { authRoutes } from "./routes/auth.routes";

const app = Fastify({ logger: true });

const pieceRepository = new JsonPieceRepository("data/pieces.json");
const pieceService = new PieceService(pieceRepository);
const pieceController = new PieceController(pieceService);
const userRepository = new JsonUserRepository("data/users.json");
const authService = new AuthService(userRepository);
const authController = new AuthController(authService);

async function start() {
  await app.register(cors, { origin: true });

  app.get("/api/health", async () => {
    return { status: "ok" };
  });

  pieceRoutes(app, pieceController);
  authRoutes(app, authController);

  await app.listen({ port: 3000, host: "0.0.0.0" });
}

start();
