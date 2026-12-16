import { readFile } from "node:fs/promises";
import { z } from "zod";
import { User } from "../entities/User";
import { userDataSchema } from "../schemas/user.schema";
import { IUserRepository } from "./IUserRepository";

// Implémentation du contrat avec un fichier JSON
export class JsonUserRepository implements IUserRepository {
  constructor(private readonly filePath: string) {}

  private async lireFichier(): Promise<User[]> {
    const contenu = await readFile(this.filePath, "utf-8");
    // Validation Zod à la lecture, puis transformation en entités
    const donnees = z.array(userDataSchema).parse(JSON.parse(contenu));
    return donnees.map(
      (d) => new User(d.id, d.email, d.motDePasseHash, d.role),
    );
  }

  async findByEmail(email: string): Promise<User | null> {
    const users = await this.lireFichier();
    return (
      users.find((u) => u.email.toLowerCase() === email.toLowerCase()) ?? null
    );
  }
}
