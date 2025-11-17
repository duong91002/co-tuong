const getPieceIcon = (type: string) => {
  switch (type) {
    case "chariot":
      return "♖";
    case "horse":
      return "♘";
    case "elephant":
      return "♗";
    case "advisor":
      return "♕";
    case "general":
      return "♔";
    case "cannon":
      return "P";
    case "soldier":
      return "♙";
    default:
      return "";
  }
};

export { getPieceIcon };
