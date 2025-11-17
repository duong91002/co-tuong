export type Player = "red" | "black";
export type PieceType =
  | "general"
  | "advisor"
  | "elephant"
  | "horse"
  | "chariot"
  | "cannon"
  | "soldier";
export type Position = { row: number; col: number };

export interface Piece {
  player: Player;
  position: Position;
  type: PieceType;
  getAvailableMoves(board: (Piece | null)[][]): Position[];
  setPosition(pos: Position): void;
  createPiece(player: Player, position: Position): Piece;
}
