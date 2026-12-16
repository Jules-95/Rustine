import { FastifyInstance, FastifyRequest, FastifyReply } from "fastify";
import { PieceController } from "../controllers/PieceController";
import { AuthService } from "../services/AuthService";
import { Role } from "../entities/User";

export function pieceRoutes(
  app: FastifyInstance,
  controller: PieceController,
  authService: AuthService,
) {
  // Vérifier token et rôle avant d'exéc la route
  async function verifier(
    req: FastifyRequest,
    reply: FastifyReply,
    roles: Role[],
  ) {
    const token = (req.headers.authorization ?? "").replace("Bearer ", "");
    const user = authService.trouverUtilisateur(token);

    if (!user) {
      return reply.status(401).send({ message: "Vous devez être connecté" });
    }
    if (!roles.includes(user.role)) {
      return reply.status(403).send({ message: "Accès refusé" });
    }
  }

  // Lecture : mécano et responsable
  // Gestion : responsable 
  
  app.get(
    "/api/pieces",
    {
      preHandler: (req, reply) =>
        verifier(req, reply, ["mecanicien", "responsable"]),
    },
    (req, reply) => controller.lister(req, reply),
  );

  app.post(
    "/api/pieces",
    { preHandler: (req, reply) => verifier(req, reply, ["responsable"]) },
    (req, reply) => controller.creer(req, reply),
  );

  app.put(
    "/api/pieces/:id",
    { preHandler: (req, reply) => verifier(req, reply, ["responsable"]) },
    (req, reply) => controller.modifier(req, reply),
  );

  app.delete(
    "/api/pieces/:id",
    { preHandler: (req, reply) => verifier(req, reply, ["responsable"]) },
    (req, reply) => controller.supprimer(req, reply),
  );
}
