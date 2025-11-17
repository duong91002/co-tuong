import type { GameState } from "../types/GameState";
import type { IGameRepository } from "./IGameRepository";

export class LoggingRepositoryDecorator implements IGameRepository {
  private inner: IGameRepository;
  constructor(inner: IGameRepository) {
    this.inner = inner;
  }

  save(gameState: GameState): void {
    const serialized = JSON.stringify(gameState);
    console.log("[Repo] Saving", serialized.slice(0, 120));
    this.inner.save(gameState);
  }

  load(): GameState | null {
    console.log("[Repo] Loading");
    return this.inner.load();
  }
  clear(): void {
    console.log("[Repo] Clearing");
    this.inner.clear();
  }
}
