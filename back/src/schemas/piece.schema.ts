import { z } from 'zod';

// Données recues par l'api (creation / modif)
// Pas d'id, le serveur le génère avec randomUUID (PieceService)
export const pieceInputSchema = z.object({
    nom: z.string().trim().min(1, 'Nom obligatoire'), 
    prix: z.number().positive('Le prix doit être superieur à 0'),
    quantite: z.number().int().min(0, 'Pas de quantité négative')
}); 

// Données lues dans le fichier JSON (avec l'id)
export const pieceDataSchema = pieceInputSchema.extend({
    id: z.string(),
});

// types ts générés automatiquement depuis les schémas
export type PieceInput = z.infer<typeof pieceInputSchema>;
export type PieceData = z.infer<typeof pieceDataSchema>;