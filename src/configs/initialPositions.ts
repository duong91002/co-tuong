import { AdvisorFactory } from "../core/creators/AdvisorFactory";
import { CannonFactory } from "../core/creators/CannonFactory";
import { ChariotFactory } from "../core/creators/ChariotFactory";
import { ElephantFactory } from "../core/creators/ElephantFactory";
import { GeneralFactory } from "../core/creators/GeneralFactory";
import { HorseFactory } from "../core/creators/HorseFactory";
import type { PieceFactory } from "../core/creators/PieceFactory";
import { SoldierFactory } from "../core/creators/SoldierFactory";
import type { Piece, Player, Position } from "../core/types/Piece";

export const initialPositions: Record<
  Player,
  { factory: PieceFactory<Piece>; positions: Position[] }[]
> = {
  red: [
    { factory: new GeneralFactory(), positions: [{ row: 0, col: 4 }] },
    {
      factory: new AdvisorFactory(),
      positions: [
        { row: 0, col: 3 },
        { row: 0, col: 5 },
      ],
    },
    {
      factory: new ElephantFactory(),
      positions: [
        { row: 0, col: 2 },
        { row: 0, col: 6 },
      ],
    },
    {
      factory: new HorseFactory(),
      positions: [
        { row: 0, col: 1 },
        { row: 0, col: 7 },
      ],
    },
    {
      factory: new ChariotFactory(),
      positions: [
        { row: 0, col: 0 },
        { row: 0, col: 8 },
      ],
    },
    {
      factory: new CannonFactory(),
      positions: [
        { row: 2, col: 1 },
        { row: 2, col: 7 },
      ],
    },
    {
      factory: new SoldierFactory(),
      positions: Array.from({ length: 5 }, (_, i) => ({ row: 3, col: i * 2 })),
    },
  ],
  black: [
    { factory: new GeneralFactory(), positions: [{ row: 9, col: 4 }] },
    {
      factory: new AdvisorFactory(),
      positions: [
        { row: 9, col: 3 },
        { row: 9, col: 5 },
      ],
    },
    {
      factory: new ElephantFactory(),
      positions: [
        { row: 9, col: 2 },
        { row: 9, col: 6 },
      ],
    },
    {
      factory: new HorseFactory(),
      positions: [
        { row: 9, col: 1 },
        { row: 9, col: 7 },
      ],
    },
    {
      factory: new ChariotFactory(),
      positions: [
        { row: 9, col: 0 },
        { row: 9, col: 8 },
      ],
    },
    {
      factory: new CannonFactory(),
      positions: [
        { row: 7, col: 1 },
        { row: 7, col: 7 },
      ],
    },
    {
      factory: new SoldierFactory(),
      positions: Array.from({ length: 5 }, (_, i) => ({ row: 6, col: i * 2 })),
    },
  ],
};
