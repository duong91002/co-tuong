// tuong.
import { Elephant } from "../pieces/Elephant";
import type { Player, Position } from "../types/Piece";
import { PieceFactory } from "./PieceFactory";
export class ElephantFactory extends PieceFactory<Elephant> {
  createFactory(player: Player, pos: Position): Elephant {
    return new Elephant(player, pos);
  }
}
