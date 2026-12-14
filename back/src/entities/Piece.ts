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
        if (prix < 0) {
            throw new Error('Pas de prix négatif')
        }
        if (quantite < 0) {
            throw new Error('Pas de quantité négative')
        }
    }

    toJSON() {
        return {
            id: this.id,
            nom: this._nom, 
            prix: this._prix,
            quantite: this._quantite,
        };
    }
}