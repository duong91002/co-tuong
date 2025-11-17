import type { Piece, Player } from "./Piece";

export interface GameState {
  board: (Piece | null)[][];
  history: (Piece | null)[][][];
  currentPlayer: Player;
}
