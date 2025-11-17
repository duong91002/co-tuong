import React, { createContext, useContext, useState } from "react";

import { LocalStorageRepository } from "../core/reponsitory/LocalStorageRepository";
import { LoggingRepositoryDecorator } from "../core/reponsitory/LoggingRepositoryDecorator";
import { GameEngine } from "../core/engine/GameEngine";

const repo = new LoggingRepositoryDecorator(new LocalStorageRepository());
const engine = new GameEngine(repo);

const GameContext = createContext<{ engine: GameEngine } | null>(null);

export const GameProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [e] = useState(engine);
  return (
    <GameContext.Provider value={{ engine: e }}>
      {children}
    </GameContext.Provider>
  );
};

export const useGame = () => {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error("useGame must be used within GameProvider");
  return ctx;
};
