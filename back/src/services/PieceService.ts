import { randomUUID } from "node:crypto";
import { Piece } from "../entities/Piece";
import { IPieceRepository } from "../repositories/IPieceRepository";
import { PieceInput } from "../schemas/piece.schema";

// Logique applicative des pièces : orchestre l'entité et le repository
export class PieceService {
  // Injection de dépendnace : le reposi est fourni de l'exterieur (server.ts )
  constructor(private readonly repository: IPieceRepository) {}

  async lister(): Promise<Piece[]> {
    return this.repository.findAll();
  }

  async creer(donnees: PieceInput): Promise<Piece> {
    // Pas deux pièces avec le m^me nom
    // Idée faudrait rediriger vers modifier pour mettre à jours les qtés
    const pieces = await this.repository.findAll();
    const doublon = pieces.find(
      (p) => p.nom.toLowerCase() === donnees.nom.toLowerCase(),
    );
    if (doublon) {
      throw new Error("Cette pièce existe déja");
    }
    // l'entité verifie les règles métiers, si elle échoue, rien est enregistré
    const piece = new Piece(
      randomUUID(),
      donnees.nom,
      donnees.prix,
      donnees.quantite,
    );
    await this.repository.save(piece);
    return piece;
  }

  async modifier(id: string, donnees: PieceInput): Promise<Piece | null> {
    const piece = await this.repository.findById(id);
    if (!piece) {
      return null;
    }

    // Règle metier : comme pour create - Pas de doublon de nom de piece
    const pieces = await this.repository.findAll();
    const doublon = pieces.find(
      (p) => p.id !== id && p.nom.toLowerCase() === donnees.nom.toLowerCase(),
    );
    if (doublon) {
      throw new Error("Cette pièce existe déjà");
    }

    piece.modifier(donnees.nom, donnees.prix, donnees.quantite);
    await this.repository.save(piece);
    return piece;
  }

  async supprimer(id: string): Promise<boolean> {
    const piece = await this.repository.findById(id);
    if (!piece) {
      return false;
    }
    await this.repository.delete(id);
    return true;
  }
}
