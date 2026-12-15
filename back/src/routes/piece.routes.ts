import { FastifyInstance } from "fastify";
import { PieceController } from "../controllers/PieceController";

export function pieceRoutes(app: FastifyInstance, controller: PieceController) {
    app.get('/api/pieces', (req, reply) => controller.lister(req, reply));
    app.post('/api/pieces', (req, reply) => controller.creer(req, reply));
    app.put('/api/pieces/:id', (req, reply) => controller.modifier(req, reply));
    app.delete('/api/pieces/:id', (req, reply) => controller.supprimer(req, reply));
}