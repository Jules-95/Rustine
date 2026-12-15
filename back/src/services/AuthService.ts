import { randomUUID } from "node:crypto";
import bcrypt from "bcryptjs";
import { User } from "../entities/User";
import { IUserRepository } from "../repositories/IUserRepository";
import { LoginInput } from "../schemas/user.schema";

// Gestion de la connexion (Vérifier le mdp et distribuer les tokens)
export class AuthService {
  // Tokens actifs : chaque token est associé à l'utilisateur  connecté
  private session = new Map<string, User>();

  constructor(private readonly userRepository: IUserRepository) {}

  async login(donnees: LoginInput): Promise<{ token: string; user: User }> {
    const user = await this.userRepository.findByEmail(donnees.email);
    if (!user) {
      throw new Error("Email ou mdp incorrect");
    }

    const motDePasseOk = await bcrypt.compare(
      donnees.motDePasse,
      user?.motDePasseHash,
    );
    if (!motDePasseOk) {
      throw new Error("Email ou mdp incorrect");
    }
    const token = randomUUID();
    this.session.set(token, user);
    return { token, user }; 
  }

  trouverUtilisateur(token: string): User | null {
    return this.session.get(token) ?? null; 
  }

  logout(token: string): void {
    this.session.delete(token);
  }

}
