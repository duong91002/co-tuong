// tot
import { PieceFactory } from "./PieceFactory";
import { Soldier } from "../pieces/Soldier";
import type { Player, Position } from "../types/Piece";

export class SoldierFactory extends PieceFactory<Soldier> {
  createFactory(player: Player, pos: Position): Soldier {
    return new Soldier(player, pos);
  }
}
