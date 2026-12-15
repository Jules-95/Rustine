// Une pièce existante 
export interface Piece {
    id: string;
    nom: string;
    prix: number;
    quantite: number;
}

// Ce que j'envoie pour la modif ou la créa d'une pièce
export interface PieceInput {
    nom: string;
    prix: number;
    quantite: number;
}