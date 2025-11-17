// tuong.
import type { Piece, PieceType, Player, Position } from "../types/Piece";

export class Elephant implements Piece {
  type: PieceType = "elephant";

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
    return new Elephant(player, position);
  }

  getAvailableMoves(board: (Piece | null)[][]): Position[] {
    const moves: Position[] = [];

    // 4 hướng đi của Tượng
    const dirs = [
      { r: -2, c: -2 },
      { r: -2, c: 2 },
      { r: 2, c: -2 },
      { r: 2, c: 2 },
    ];

    for (const dir of dirs) {
      const newRow = this.position.row + dir.r;
      const newCol = this.position.col + dir.c;

      // 1) Kiểm tra trong bàn cờ
      if (newRow < 0 || newRow > 9 || newCol < 0 || newCol > 8) continue;

      // 2) Kiểm tra không vượt sông
      if (this.player === "red" && newRow > 4) continue; // đỏ chỉ 0–4
      if (this.player === "black" && newRow < 5) continue; // đen chỉ 5–9

      // 3) Kiểm tra mắt tượng (ô giữa)
      const midRow = this.position.row + dir.r / 2;
      const midCol = this.position.col + dir.c / 2;

      if (board[midRow][midCol] !== null) continue; // mắt bị chặn

      // 4) Kiểm tra không ăn quân cùng màu
      const targetPiece = board[newRow][newCol];
      if (targetPiece && targetPiece.player === this.player) continue;

      // Nếu tất cả ok → nước đi hợp lệ
      moves.push({ row: newRow, col: newCol });
    }

    return moves;
  }

  // private inBoard(r: number, c: number) {
  //   return r >= 0 && r < 10 && c >= 0 && c < 9;
  // }

  // // tượng đỏ: chỉ đi hàng 5 → 9
  // // tượng đen: chỉ đi hàng 0 → 4
  // private sameSide(r: number) {
  //   if (this.player === "red") return r >= 5 && r <= 9;
  //   return r >= 0 && r <= 4;
  // }
}
