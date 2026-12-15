import { FastifyReply, FastifyRequest } from "fastify";
import { pieceInputSchema } from "../schemas/piece.schema";
import { PieceService } from "../services/PieceService";

// Lien entre les requêtes HTTP et le service
export class PieceController {
    constructor(private readonly service: PieceService) {}

    async lister(req: FastifyRequest, reply: FastifyReply) {
        const pieces = await this.service.lister();
        return reply.send(pieces);
    }

    async creer(req: FastifyRequest, reply: FastifyReply) {
        try {
            const donnees = pieceInputSchema.parse(req.body);
            const piece = await this.service.creer(donnees);
            return reply.status(201).send(piece);
        } catch (erreur: any) {
            // Erreur Zod : Je garde que le message 
            const message = erreur.issues ? erreur.issues[0].message : erreur.message;
            return reply.status(400).send({ message });
        }
    }

    async modifier(req: FastifyRequest, reply: FastifyReply) {
        const { id } = req.params as { id: string }; 
        try {
            const donnees = pieceInputSchema.parse(req.body);
            const piece = await this.service.modifier(id, donnees);
            if (!piece) {
                return reply.status(404).send({message: 'Pièce introuvable'});
            }
            return reply.send(piece);
        } catch (erreur: any) {
            return reply.status(400).send({ message: erreur.message });
        }
    }

    async supprimer(req: FastifyRequest, reply: FastifyReply) {
        const { id } = req.params as { id: string };
        const supprimee = await this.service.supprimer(id);
        if (!supprimee) {
            return reply.status(404).send({ message: 'Pièce introuvable'});
        }
        return reply.status(204).send();
    }
}