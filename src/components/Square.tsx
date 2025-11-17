import React from "react";
import type { Piece } from "../core/types/Piece";
import { getPieceIcon } from "../utils";

interface SquareProps {
  row: number;
  col: number;
  piece: Piece | null;
  isLight: boolean;
  onClick?: () => void;
  isSelected?: boolean;
  canMoveHere?: boolean;
  isChecked?: boolean;
}

const Square: React.FC<SquareProps> = ({
  piece,
  isLight,
  onClick,
  isSelected,
  canMoveHere,
  isChecked,
}) => {
  const icon = piece ? getPieceIcon(piece.type) : "";
  return (
    <div
      className={`w-[60px] h-[60px] border border-black flex items-center justify-center
    ${isLight ? "bg-yellow-100" : "bg-green-700"}
    ${isSelected ? "bg-blue-400!" : ""}
    ${
      canMoveHere ? "bg-blue-400!" : ""
    } hover:cursor-pointer hover:bg-blue-200`}
      onClick={onClick}
    >
      {piece && (
        <div
          className={`text-4xl ${
            piece.player === "red" ? "text-red-500" : "text-black"
          } ${isChecked ? "ring-4 ring-yellow-400!" : ""}`}
        >
          {icon}
        </div>
      )}
    </div>
  );
};

export default Square;
