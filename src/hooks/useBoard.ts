import { useState, useEffect } from "react";
import type { Piece, Player, Position } from "../core/types/Piece";
import { useGame } from "../context/GameProvider";
import { useModalConfirmStore } from "../stores/ModalConfirmStore";

export const useBoard = () => {
  const { engine } = useGame();

  const [board, setBoard] = useState<(Piece | null)[][]>([]);
  const [selectedPiece, setSelectedPiece] = useState<Piece | null>(null);
  const [validMoves, setValidMoves] = useState<Position[]>([]);
  const [turn, setTurn] = useState<Player>("black");
  const { openModal } = useModalConfirmStore();
  const [isWin, setIsWin] = useState(false);
  // 🔹 Hàm setup game mới
  const setupNewGame = () => {
    engine.clear(true);
    engine.setupDefault();
    setBoard([...engine.board]);
    setSelectedPiece(null);
    setValidMoves([]);
    setTurn(engine.getTurnPlayer());
    setIsWin(false);
  };

  useEffect(() => {
    setupNewGame();
  }, [engine]);
  const handleNewGame = () => {
    openModal("Start a new game?", () => {
      engine.clear();
      setupNewGame();
    });
  };

  const checkWin = (board: (Piece | null)[][]): "red" | "black" | null => {
    let redGeneral = false;
    let blackGeneral = false;

    for (let row = 0; row < board.length; row++) {
      for (let col = 0; col < board[row].length; col++) {
        const piece = board[row][col];
        if (!piece) continue;
        if (piece.type === "general") {
          if (piece.player === "red") redGeneral = true;
          else blackGeneral = true;
        }
      }
    }

    if (!redGeneral) return "black";
    if (!blackGeneral) return "red";
    return null;
  };
  const isCheck = (board: (Piece | null)[][], player: Player): boolean => {
    // Tìm tướng của người chơi
    let generalPos: Position | null = null;
    for (let row = 0; row < board.length; row++) {
      for (let col = 0; col < board[row].length; col++) {
        const piece = board[row][col];
        if (!piece) continue;
        if (piece.type === "general" && piece.player === player) {
          generalPos = { row, col };
          break;
        }
      }
    }

    if (!generalPos) return false;
    for (let row = 0; row < board.length; row++) {
      for (let col = 0; col < board[row].length; col++) {
        const piece = board[row][col];
        if (!piece) continue;
        if (piece.player !== player) {
          const moves = piece.getAvailableMoves(board);
          if (
            moves.some(
              (m) => m.row === generalPos.row && m.col === generalPos.col
            )
          ) {
            return true;
          }
        }
      }
    }
    return false;
  };
  const filterMovesPreventCheck = (piece: Piece, board: (Piece | null)[][]) => {
    const moves = piece.getAvailableMoves(board);

    return moves.filter((move) => {
      // Giả lập board sau nước đi
      const newBoard = board.map((row) => [...row]);
      newBoard[piece.position.row][piece.position.col] = null;
      const moved = piece.createPiece(piece.player, move);
      moved.setPosition(move);
      newBoard[move.row][move.col] = moved;

      // Nếu Tướng mình không bị chiếu → nước đi hợp lệ
      return !isCheck(newBoard, piece.player);
    });
  };
  const isCheckmate = (board: (Piece | null)[][], player: Player): boolean => {
    // Bước 1: kiểm tra có đang bị chiếu không
    if (!isCheck(board, player)) return false;

    // Bước 2: lấy tất cả quân của player
    const pieces: Piece[] = [];
    for (let r = 0; r < 10; r++) {
      for (let c = 0; c < 9; c++) {
        const p = board[r][c];
        if (p && p.player === player) pieces.push(p);
      }
    }

    // Bước 3: kiểm tra từng nước đi của mỗi quân
    for (const piece of pieces) {
      const moves = filterMovesPreventCheck(piece, board); // nước đi hợp lệ
      if (moves.length > 0) return false; // còn nước đi → chưa chiếu bí
    }

    // Bước 4: không còn nước đi hợp lệ → chiếu bí
    return true;
  };

  const handleClick = (row: number, col: number) => {
    const clickedPiece = board[row][col];
    // 1️⃣ Chọn quân nếu đúng lượt
    if (clickedPiece && clickedPiece.player === turn) {
      setSelectedPiece(clickedPiece);
      // console.log("debug2: ", clickedPiece.type, clickedPiece.position, board);
      const moves = filterMovesPreventCheck(clickedPiece, board);
      setValidMoves(moves);
      return;
    }

    // 2️⃣ Nếu đã chọn quân → thử di chuyển
    if (selectedPiece) {
      const isValid = validMoves.some((m) => m.row === row && m.col === col);
      if (isValid) {
        const newBoard = board.map((r) => [...r]);

        newBoard[selectedPiece.position.row][selectedPiece.position.col] = null;

        const movedPiece = selectedPiece.createPiece(selectedPiece.player, {
          row,
          col,
        });
        movedPiece.setPosition({ row, col });

        newBoard[row][col] = movedPiece;

        setBoard(newBoard);
        setSelectedPiece(null);
        setValidMoves([]);
        setTurn((prev) => (prev === "red" ? "black" : "red"));

        // 🔹 Kiểm tra thắng
        const winner = checkWin(newBoard);
        const isCheckmateResult = isCheckmate(
          newBoard,
          turn === "red" ? "black" : "red"
        );

        if (winner) {
          openModal(`${winner.toUpperCase()} WINS! New game?`, () => {
            setupNewGame();
          });
          setIsWin(true);
          return;
        }

        if (isCheckmateResult) {
          openModal(
            `Checkmate! Game over. ${turn.toUpperCase()} WINS! New game?`,
            () => {
              setupNewGame();
            }
          );
          setIsWin(true);
          return;
        }

        engine.move(newBoard, turn === "red" ? "black" : "red");
        return;
      }

      setSelectedPiece(null);
      setValidMoves([]);
    }
  };

  return {
    board,
    selectedPiece,
    validMoves,
    turn,
    handleClick,
    handleNewGame,
    isWin,
  };
};
