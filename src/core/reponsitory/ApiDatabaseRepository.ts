import type { GameState } from "../types/GameState";
import type { IGameRepository } from "./IGameRepository";

export class LocalStorageRepository implements IGameRepository {
  save(gameState: GameState) {
    //api save
    gameState;
  }
  load() {
    //api load/
    return null;
  }
  clear(): void {
    //api clear
  }
}
