import type { GameState } from "../types/GameState";

export interface IGameRepository {
  save(gameState: GameState): void;
  load(): GameState | null;
  clear(): void;
}
