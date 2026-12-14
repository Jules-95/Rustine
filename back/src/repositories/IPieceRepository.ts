import { Piece } from '../entities/Piece';

export interface IPieceRepository {
  findAll(): Promise<Piece[]>;
  findById(id: string): Promise<Piece | null>;
  save(piece: Piece): Promise<void>;
  delete(id: string): Promise<void>;
}