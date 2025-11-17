//tuong'
import type { Piece, PieceType, Player, Position } from "../types/Piece";

export class General implements Piece {
  type: PieceType = "general";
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
    return new General(player, position);
  }

  getAvailableMoves(board: (Piece | null)[][]): Position[] {
    const moves: Position[] = [];
    const { row, col } = this.position;

    // 4 hướng đi thẳng
    const dirs = [
      { r: -1, c: 0 },
      { r: 1, c: 0 },
      { r: 0, c: -1 },
      { r: 0, c: 1 },
    ];

    for (const d of dirs) {
      const nr = row + d.r;
      const nc = col + d.c;

      // 1) phải nằm trong cung
      if (!this.isInsidePalace(nr, nc)) continue;

      // 2) ô đến phải rỗng hoặc quân địch
      const target = board[nr][nc];
      if (!target || target.player !== this.player) {
        moves.push({ row: nr, col: nc });
      }
    }

    // 3) Luật tướng đối tướng
    const face = this.getFaceToFace(board);
    if (face) moves.push(face);

    return moves;
  }

  // ====== Cung Tướng ======
  private isInsidePalace(row: number, col: number) {
    // Cột cố định 3–5
    if (col < 3 || col > 5) return false;

    // CHỈNH: layout Đỏ trên – Đen dưới
    if (this.player === "red") {
      // Đỏ ở trên → hàng 0–2
      return row >= 0 && row <= 2;
    } else {
      // Đen ở dưới → hàng 7–9
      return row >= 7 && row <= 9;
    }
  }

  // ====== Luật Tướng đối Tướng ======
  private getFaceToFace(board: (Piece | null)[][]): Position | null {
    const col = this.position.col;
    let enemy: Position | null = null;

    // tìm tướng đối diện theo cột
    for (let r = 0; r < 10; r++) {
      const p = board[r][col];
      if (p && p.type === "general" && p.player !== this.player) {
        enemy = { row: r, col };
        break;
      }
    }

    if (!enemy) return null;

    // kiểm tra có quân nào đứng giữa 2 tướng không
    const a = Math.min(this.position.row, enemy.row);
    const b = Math.max(this.position.row, enemy.row);

    for (let r = a + 1; r < b; r++) {
      if (board[r][col]) return null; // bị chắn → không đối mặt
    }

    return enemy;
  }
}
