// ma
import { Horse } from "../pieces/Horse";
import type { Player, Position } from "../types/Piece";
import { PieceFactory } from "./PieceFactory";
export class HorseFactory extends PieceFactory<Horse> {
  createFactory(player: Player, pos: Position): Horse {
    return new Horse(player, pos);
  }
}
