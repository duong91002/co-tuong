import Square from "./Square";
import { useBoard } from "../hooks/useBoard";

const Board: React.FC = () => {
  const {
    board,
    selectedPiece,
    validMoves,
    turn,
    handleClick,
    handleNewGame,
    isWin,
  } = useBoard();
  // console.log("turn: ", turn, "validateMove: ", validMoves);
  // console.log("debug:", checkedPosition);
  return (
    <div className="relative">
      {/* Overlay khi win */}
      {isWin && (
        <div className="absolute inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg text-center">
            <h2 className="text-2xl font-bold mb-4">
              {turn.toUpperCase()} WINS!
            </h2>
            <button
              onClick={handleNewGame}
              className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 hover:cursor-pointer"
            >
              New Game
            </button>
          </div>
        </div>
      )}

      {/* Bàn cờ */}
      <div className="grid grid-rows-10 grid-cols-9 w-[540px] h-[600px] mx-auto border-4 border-black">
        {board.flatMap((row, rIdx) =>
          row.map((piece, cIdx) => {
            const isLight = (rIdx + cIdx) % 2 === 0;
            return (
              <Square
                key={`${rIdx}-${cIdx}`}
                row={rIdx}
                col={cIdx}
                piece={piece}
                isLight={isLight}
                onClick={() => handleClick(rIdx, cIdx)}
                isSelected={
                  piece !== null &&
                  selectedPiece?.position.row === rIdx &&
                  selectedPiece?.position.col === cIdx
                }
                canMoveHere={
                  !isWin &&
                  validMoves.some((m) => m.row === rIdx && m.col === cIdx)
                }
              />
            );
          })
        )}
      </div>
      <div className="flex items-center justify-center mt-4">
        <button
          onClick={handleNewGame}
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 hover:cursor-pointer"
        >
          New Game
        </button>
      </div>
    </div>
  );
};

export default Board;
