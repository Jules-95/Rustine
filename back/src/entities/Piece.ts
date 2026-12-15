// Entité métier : L'état de validité de la pièce
export class Piece {
    constructor(
        public readonly id: string,
        private _nom: string,
        private _prix: number,
        private _quantite: number,

    ) {
        this.valider(_nom, _prix, _quantite);
    }

    get nom(): string {
        return this._nom;
    }

    get prix(): number {
        return this._prix;
    }

    get quantite(): number {
        return this._quantite;
    }

    // Lors dr la modif - revérification des règles 
    modifier(nom: string, prix: number, quantite: number): void {
        this.valider(nom, prix, quantite);
        this._nom= nom;
        this._prix= prix;
        this._quantite = quantite;
    }

    private valider(nom: string, prix: number, quantite: number): void {
        if (nom.trim() === '') {
            throw new Error('Nom obligatoire');
        } 
        if (prix <= 0) {
            throw new Error('Le prix doit être supérieur à 0')
        }
        if (quantite < 0) {
            throw new Error('Pas de quantité négative')
        }
    }

    // Appelé automatiquement par JSON stringify lors de l'enregistrement. 
    toJSON() {
        return {
            id: this.id,
            nom: this._nom, 
            prix: this._prix,
            quantite: this._quantite,
        };
    }
}