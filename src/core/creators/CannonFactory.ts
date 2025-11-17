// phao
import { Cannon } from "../pieces/Cannon";
import type { Player, Position } from "../types/Piece";
import { PieceFactory } from "./PieceFactory";
export class CannonFactory extends PieceFactory<Cannon> {
  createFactory(player: Player, pos: Position): Cannon {
    return new Cannon(player, pos);
  }
}
