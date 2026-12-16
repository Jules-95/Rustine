import { FastifyRequest, FastifyReply } from "fastify";
import { loginSchema } from "../schemas/user.schema";
import { AuthService } from "../services/AuthService";

 // Gère les requêtes de login et de logout
export class AuthController {
    constructor(private readonly service: AuthService) {}

    async login(req: FastifyRequest, reply: FastifyReply) {
        try {
            const donnees = loginSchema.parse(req.body); 
            const { token, user } = await this.service.login(donnees);
            // Renvoi du token et le role, pas l'empreinte du mdp
            return reply.send({ token, email: user.email, role: user.role });
        } catch (erreur: any) {
            //Si champ manquant (zod) : 400 /identif incorrects : 401
            if (erreur.issues) {
                return reply.status(400).send({ message: erreur.issues[0].message });
            }
            return reply.status(401).send({ message: erreur.message });
        }
    }

    async logout(req: FastifyRequest, reply: FastifyReply) {
        const token = (req.headers.authorization ?? '').replace('Bearer ', '');
        this.service.logout(token);
        return reply.status(204).send();
    }
}