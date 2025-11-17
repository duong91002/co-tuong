// xe
import { Chariot } from "../pieces/Chariot";
import type { Player, Position } from "../types/Piece";
import { PieceFactory } from "./PieceFactory";
export class ChariotFactory extends PieceFactory<Chariot> {
  createFactory(player: Player, pos: Position): Chariot {
    return new Chariot(player, pos);
  }
}
