import { z } from 'zod';

export const pieceInputSchema = z.object({
    nom: z.string().trim().min(1, 'Nom obligatoire'), 
    prix: z.number().min(0, 'Pas de prix negatif'),
    quantite: z.number().int().min(0, 'Pas de quantité négative')
}); 

export const pieceDataSchema = pieceInputSchema.extend({
    id: z.string(),
});

export type PieceInput = z.infer<typeof pieceInputSchema>;
export type PieceData = z.infer<typeof pieceDataSchema>;