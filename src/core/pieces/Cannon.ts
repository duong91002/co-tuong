// phao
import type { Piece, PieceType, Player, Position } from "../types/Piece";

export class Cannon implements Piece {
  type: PieceType = "cannon";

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
    return new Cannon(player, position);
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

    // giai đoạn 1: đi tự do (không nhảy)
    while (this.inBoard(r, c)) {
      const p = board[r][c];

      // gặp quân đầu tiên => chuyển sang giai đoạn 2
      if (p) break;

      // ô trống => có thể đi
      moves.push({ row: r, col: c });

      r += dr;
      c += dc;
    }

    // giai đoạn 2: tìm quân để ăn (phải có đúng 1 "chốt chặn")
    // bỏ qua đúng 1 quân đầu tiên
    r += dr;
    c += dc;

    while (this.inBoard(r, c)) {
      const p = board[r][c];

      if (p) {
        // có quân => chỉ ăn nếu khác màu
        if (p.player !== this.player) moves.push({ row: r, col: c });
        break; // pháo chỉ nhảy qua được 1 quân duy nhất
      }

      r += dr;
      c += dc;
    }
  }

  private inBoard(r: number, c: number) {
    return r >= 0 && r < 10 && c >= 0 && c < 9;
  }
}
