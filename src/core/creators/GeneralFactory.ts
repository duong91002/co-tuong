// tuong'
//class GeneralCreator extends PieceCreator
import { General } from "../pieces/General";
import type { Player, Position } from "../types/Piece";
import { PieceFactory } from "./PieceFactory";
export class GeneralFactory extends PieceFactory<General> {
  createFactory(player: Player, pos: Position): General {
    return new General(player, pos);
  }
}
