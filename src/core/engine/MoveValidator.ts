import type { Position } from "../types/Piece";

export interface IMoveValidator {
  isValidMove(from: Position, to: Position, board: (any | null)[][]): boolean;
}

export class SimpleValidator implements IMoveValidator {
  isValidMove(from: Position, to: Position, board: (any | null)[][]): boolean {
    // cơ bản: nằm trong board, không ăn quân ta
    if (to.row < 0 || to.row > 9 || to.col < 0 || to.col > 8) return false;
    const target = board[to.row][to.col];
    if (target && target.player === board[from.row][from.col].player)
      return false;
    return true;
  }
}
