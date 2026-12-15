export type Role = 'client' | 'mecanicien' | 'responsable'

// Entitée utilisateur avec stockage de l'empreinte du mdp uniquement 
export class User {
    constructor(
        public readonly id: string,
        public readonly email: string,
        public readonly motDePasseHash: string,
        public readonly role: Role,
    ) {
        if (!email.includes('@')) {
            throw new Error ('Email invalide');
        }
    }
}