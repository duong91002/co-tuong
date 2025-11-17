import { initialPositions } from "../../configs/initialPositions";
import { AdvisorFactory } from "../creators/AdvisorFactory";
import { CannonFactory } from "../creators/CannonFactory";
import { ChariotFactory } from "../creators/ChariotFactory";
import { ElephantFactory } from "../creators/ElephantFactory";
import { GeneralFactory } from "../creators/GeneralFactory";
import { HorseFactory } from "../creators/HorseFactory";
import { PieceFactory } from "../creators/PieceFactory";
import { SoldierFactory } from "../creators/SoldierFactory";
import type { IGameRepository } from "../reponsitory/IGameRepository";
import type { Piece, Player, Position } from "../types/Piece";

interface ICell {
  player: Player;
  type: any;
  position: Position;
}
export class GameEngine {
  board: (Piece | null)[][] = this.createEmptyBoard();
  private repository: IGameRepository;

  constructor(repository: IGameRepository) {
    this.repository = repository;
  }

  // 🔹 Factory pattern: tạo 1 quân cờ
  private createPiece<T extends Piece>(
    factory: PieceFactory<T>,
    player: Player,
    position: { row: number; col: number }
  ) {
    return factory.someOperation(player, position);
  }

  // 🔹 Setup mặc định hoặc load từ repository
  setupDefault() {
    const savedState = this.repository.load();

    if (savedState) {
      if (
        !savedState.currentPlayer ||
        !["red", "black"].includes(savedState.currentPlayer) ||
        !this.isValidBoard(savedState.board)
      ) {
        this.clear(true);
      } else {
        this.rehydrateBoard(savedState.board);
      }
    } else {
      this.initBoard();
    }
  }

  // 🔹 Khởi tạo board từ initialPositions
  private initBoard() {
    this.board = this.createEmptyBoard();

    (["red", "black"] as Player[]).forEach((player) => {
      initialPositions[player].forEach((item) => {
        item.positions.forEach((pos) => {
          this.board[pos.row][pos.col] = this.createPiece(
            item.factory,
            player,
            pos
          );
        });
      });
    });
  }

  // 🔹 Move và lưu board vào repository
  move(newBoard: (Piece | null)[][], currentPlayer: Player) {
    const history = this.repository.load()?.history || [];

    const clonedBoard = newBoard.map((row) =>
      row.map((piece) =>
        piece ? piece.createPiece(piece.player, { ...piece.position }) : null
      )
    );

    this.repository.save({
      board: newBoard,
      history: [...history, clonedBoard],
      currentPlayer: currentPlayer === "red" ? "black" : "red",
    });
  }

  // 🔹 Clear board và repository, có option init lại
  clear(resetBoard: boolean = false) {
    this.board = this.createEmptyBoard();
    this.repository.clear();
    if (resetBoard) this.initBoard();
  }

  // 🔹 Lấy lượt hiện tại
  getTurnPlayer(): Player {
    const currentPlayer = this.repository.load()?.currentPlayer;
    return currentPlayer === "black" ? "red" : "black";
  }

  // 🔹 Load board từ repository
  private rehydrateBoard(savedBoard: any[][]) {
    this.board = this.createEmptyBoard();

    const factoryMap: Record<string, PieceFactory<any>> = {
      general: new GeneralFactory(),
      advisor: new AdvisorFactory(),
      elephant: new ElephantFactory(),
      horse: new HorseFactory(),
      chariot: new ChariotFactory(),
      cannon: new CannonFactory(),
      soldier: new SoldierFactory(),
    };

    this.board = savedBoard.map((row) =>
      row.map((cell: ICell) =>
        cell
          ? this.createPiece(
              factoryMap[cell.type.toLowerCase()],
              cell.player,
              cell.position
            )
          : null
      )
    );
  }

  // 🔹 Validate board (chống sửa localStorage)
  private isValidBoard(board: any[][]): boolean {
    if (!Array.isArray(board) || board.length !== 10) return false;

    return board.every(
      (row) =>
        Array.isArray(row) &&
        row.length === 9 &&
        row.every((cell: ICell) => {
          if (!cell) return true;
          return (
            typeof cell.type === "string" &&
            [
              "general",
              "advisor",
              "elephant",
              "horse",
              "chariot",
              "cannon",
              "soldier",
            ].includes(cell.type.toLowerCase()) &&
            typeof cell.player === "string" &&
            typeof cell.position?.row === "number" &&
            typeof cell.position?.col === "number"
          );
        })
    );
  }

  // 🔹 Helper: tạo board rỗng
  private createEmptyBoard(): (Piece | null)[][] {
    return Array.from({ length: 10 }, () => Array(9).fill(null));
  }
}
