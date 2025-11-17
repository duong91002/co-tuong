// abstract class Piece (player, Position)
//          public abstract create(player: Player, position: Position): Piece

import type { Piece, Player, Position } from "../types/Piece";

export abstract class PieceFactory<T extends Piece> {
  abstract createFactory(player: Player, pos: Position): T;

  public someOperation(player: Player, pos: Position): Piece {
    const instance = this.createFactory(player, pos);
    return instance.createPiece(player, pos);
  }
}
