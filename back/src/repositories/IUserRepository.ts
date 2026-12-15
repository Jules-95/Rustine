import { User } from '../entities/User';

// contrat d'accès aux utilisateurs 
export interface IUserRepository {
    findByEmail(email: string): Promise<User | null>;
}