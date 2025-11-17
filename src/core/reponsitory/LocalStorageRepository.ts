import type { GameState } from "../types/GameState";
import type { IGameRepository } from "./IGameRepository";

export class LocalStorageRepository implements IGameRepository {
  key = "cotuong:game";
  save(gameState: GameState) {
    localStorage.setItem(this.key, JSON.stringify(gameState));
  }
  load() {
    const data = localStorage.getItem(this.key);
    return data ? JSON.parse(data) : null;
  }
  clear(): void {
    localStorage.removeItem(this.key);
  }
}
