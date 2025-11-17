// si
import { Advisor } from "../pieces/Advisor";
import type { Player, Position } from "../types/Piece";
import { PieceFactory } from "./PieceFactory";
export class AdvisorFactory extends PieceFactory<Advisor> {
  createFactory(player: Player, pos: Position): Advisor {
    return new Advisor(player, pos);
  }
}
