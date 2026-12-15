import { Piece } from '../entities/Piece';

// Contrat d'accès aux pièces : Le service dépend de cette interface 
export interface IPieceRepository {
  findAll(): Promise<Piece[]>;
  findById(id: string): Promise<Piece | null>;
  save(piece: Piece): Promise<void>;
  delete(id: string): Promise<void>;
}