//si
import type { Piece, PieceType, Player, Position } from "../types/Piece";

export class Advisor implements Piece {
  type: PieceType = "advisor";
  player: Player;
  position: Position;

  constructor(player: Player, position: Position) {
    this.player = player;
    this.position = position;
  }

  createPiece(player: Player, position: Position): Piece {
    return new Advisor(player, position);
  }

  setPosition(pos: Position) {
    this.position = pos;
  }

  getAvailableMoves(board: (Piece | null)[][]): Position[] {
    const moves: Position[] = [];
    const { row, col } = this.position;

    // console.log(
    //   `🔍 [Advisor] Checking moves for ${this.player} at (${row}, ${col})`
    // );

    const dirs = [
      { r: -1, c: -1 },
      { r: -1, c: 1 },
      { r: 1, c: -1 },
      { r: 1, c: 1 },
    ];

    for (const d of dirs) {
      const nr = row + d.r;
      const nc = col + d.c;

      // console.log(`➡️ Trying target (${nr}, ${nc})`);

      // 1. Kiểm tra trong cung
      if (!this.isInsidePalace(nr, nc)) {
        // console.log("   ❌ Outside palace");
        continue;
      }

      const target = board[nr][nc];

      // 2. Không ăn quân mình
      if (target && target.player === this.player) {
        // console.log(
        //   `   ❌ Blocked by same-color piece (${target.type}) at (${nr}, ${nc})`
        // );
        continue;
      }

      // Hợp lệ
      // console.log(`   ✔️ Valid move: (${nr}, ${nc})`);
      moves.push({ row: nr, col: nc });
    }

    // console.log("🎯 Final valid moves:", moves);

    return moves;
  }

  private isInsidePalace(row: number, col: number): boolean {
    if (col < 3 || col > 5) return false;

    // RED ở trên (0..2)
    if (this.player === "red") {
      return row >= 0 && row <= 2;
    }

    // BLACK ở dưới (7..9)
    return row >= 7 && row <= 9;
  }
}
