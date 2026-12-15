import { readFile, writeFile } from "node:fs/promises";
import { z } from "zod";
import { Piece } from "../entities/Piece";
import { pieceDataSchema } from "../schemas/piece.schema";
import { IPieceRepository } from "./IPieceRepository";

// Implémentation du contrat avec un fichier Json
export class JsonPieceRepository implements IPieceRepository {
    constructor(private readonly filePath: string) {}

    private async lireFichier(): Promise<Piece[]> {
        const contenu = await readFile(this.filePath, 'utf-8');
        // Validation zod à la lecture puis transformation en entités
        const donnees = z.array(pieceDataSchema).parse(JSON.parse(contenu));
        return donnees.map((d) => new Piece(d.id, d.nom, d.prix, d.quantite));
    }

    private async ecrireFichier(piece: Piece[]): Promise<void> {
        await writeFile(this.filePath, JSON.stringify(piece, null, 2), 'utf-8');
    }

    async findAll(): Promise<Piece[]> {
        return this.lireFichier();
    }

    async findById(id: string): Promise<Piece | null> {
        const pieces = await this.lireFichier(); 
        return pieces.find((p) => p.id === id) ?? null;
    }

    async save(piece: Piece): Promise<void> {
        const pieces = await this.lireFichier();
        const index = pieces.findIndex((p) => p.id === piece.id);
        // Si absente = créatiobn / Si présnete = modification
        // -1 pour la position dans le tableau (négative impossible)
        if (index === -1) {
            pieces.push(piece);
        } else {
            pieces[index] = piece;
        }
        await this.ecrireFichier(pieces);
    }

    async delete(id: string): Promise<void> {
        const pieces = await this.lireFichier(); 
        const restantes = pieces.filter((p) => p.id !== id);
        await this.ecrireFichier(restantes);
    }
}