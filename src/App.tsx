// import "./App.css";

import Board from "./components/Board";
import ModalConfirm from "./components/modals/ModalConfirm";
import { GameProvider } from "./context/GameProvider";

function App() {
  return (
    <GameProvider>
      <div className="flex justify-center items-center h-screen">
        <Board />
      </div>
      <ModalConfirm />
    </GameProvider>
  );
}

export default App;
