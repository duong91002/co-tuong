// xe
import type { Piece, PieceType, Player, Position } from "../types/Piece";

export class Chariot implements Piece {
  type: PieceType = "chariot";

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
    return new Chariot(player, position);
  }

  getAvailableMoves(board: (Piece | null)[][]): Position[] {
    const moves: Position[] = [];

    const row = this.position.row;
    const col = this.position.col;

    // 4 hướng: lên, xuống, trái, phải
    const dirs = [
      { r: -1, c: 0 },
      { r: 1, c: 0 },
      { r: 0, c: -1 },
      { r: 0, c: 1 },
    ];

    for (const d of dirs) {
      this.scanDirection(board, row, col, d.r, d.c, moves);
    }

    return moves;
  }

  private scanDirection(
    board: (Piece | null)[][],
    row: number,
    col: number,
    dr: number,
    dc: number,
    moves: Position[]
  ) {
    let r = row + dr;
    let c = col + dc;

    while (this.inBoard(r, c)) {
      const p = board[r][c];

      if (!p) {
        // ô trống => đi được
        moves.push({ row: r, col: c });
      } else {
        // có quân => nếu khác màu thì ăn
        if (p.player !== this.player) moves.push({ row: r, col: c });
        break; // bị cản, không được đi tiếp
      }

      r += dr;
      c += dc;
    }
  }

  private inBoard(r: number, c: number) {
    return r >= 0 && r < 10 && c >= 0 && c < 9;
  }
}
