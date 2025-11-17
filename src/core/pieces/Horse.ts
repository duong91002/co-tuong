// ma
import type { Piece, PieceType, Player, Position } from "../types/Piece";

export class Horse implements Piece {
  type: PieceType = "horse";
  player: Player;
  position: Position;
  constructor(player: Player, position: Position) {
    this.player = player;
    this.position = position;
  }

  setPosition(pos: Position): void {
    this.position = pos;
  }
  createPiece(player: Player, position: Position): Piece {
    return new Horse(player, position);
  }

  getAvailableMoves(board: (Piece | null)[][]): Position[] {
    const moves: Position[] = [];

    const row = this.position.row;
    const col = this.position.col;

    // 8 vị trí chữ L
    const movesL = [
      { r: -2, c: -1, blockR: -1, blockC: 0 },
      { r: -2, c: 1, blockR: -1, blockC: 0 },
      { r: 2, c: -1, blockR: 1, blockC: 0 },
      { r: 2, c: 1, blockR: 1, blockC: 0 },

      { r: -1, c: -2, blockR: 0, blockC: -1 },
      { r: -1, c: 2, blockR: 0, blockC: 1 },
      { r: 1, c: -2, blockR: 0, blockC: -1 },
      { r: 1, c: 2, blockR: 0, blockC: 1 },
    ];

    for (const m of movesL) {
      const nr = row + m.r;
      const nc = col + m.c;

      // 1. vị trí phải trong bàn
      if (!this.inBoard(nr, nc)) continue;

      // 2. kiểm tra "chân mã" (block square)
      const br = row + m.blockR;
      const bc = col + m.blockC;
      if (board[br][bc]) continue; // chân mã bị chặn

      // 3. kiểm tra ô đến
      const target = board[nr][nc];
      if (!target || target.player !== this.player) {
        moves.push({ row: nr, col: nc });
      }
    }

    return moves;
  }

  private inBoard(r: number, c: number) {
    return r >= 0 && r < 10 && c >= 0 && c < 9;
  }
}
