// tot
import type { Piece, PieceType, Player, Position } from "../types/Piece";

export class Soldier implements Piece {
  type: PieceType = "soldier";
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
    return new Soldier(player, position);
  }

  getAvailableMoves(board: (Piece | null)[][]): Position[] {
    const moves: Position[] = [];

    const row = this.position.row;
    const col = this.position.col;

    // Nếu bàn cờ của bạn đang đặt Đỏ ở dưới và Đen ở trên:
    // Đỏ tiến xuống -> +1
    // Đen tiến lên -> -1
    const forward = this.player === "red" ? 1 : -1;

    // 1) luôn có thể đi thẳng 1 ô nếu không bị cản
    const nr = row + forward;
    if (this.inBoard(nr, col)) {
      const target = board[nr][col];
      if (!target || target.player !== this.player) {
        moves.push({ row: nr, col });
      }
    }

    // 2) nếu đã qua sông -> đi ngang
    if (this.crossedRiver(row)) {
      // trái
      if (col - 1 >= 0) {
        const left = board[row][col - 1];
        if (!left || left.player !== this.player) {
          moves.push({ row, col: col - 1 });
        }
      }

      // phải
      if (col + 1 < 9) {
        const right = board[row][col + 1];
        if (!right || right.player !== this.player) {
          moves.push({ row, col: col + 1 });
        }
      }
    }

    return moves;
  }

  private crossedRiver(row: number) {
    // đỏ qua sông khi row >= 5  (vì bạn đã đảo hướng)
    if (this.player === "red") return row >= 5;
    // đen qua sông khi row <= 4
    return row <= 4;
  }

  private inBoard(r: number, c: number) {
    return r >= 0 && r < 10 && c >= 0 && c < 9;
  }
}
