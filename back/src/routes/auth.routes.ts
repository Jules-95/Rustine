import { FastifyInstance } from "fastify";
import { AuthController } from "../controllers/AuthController";

// Routes de connexion et de déconnexion
export function authRoutes(app: FastifyInstance, controller: AuthController) {
  app.post("/api/login", (req, reply) => controller.login(req, reply));
  app.post("/api/logout", (req, reply) => controller.logout(req, reply));
}
