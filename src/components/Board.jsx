import "./Board.css";

const Board = ({
  board,
  getSelectedBoardCards,
  isSelected = false,
  handleDeleteBoard,
}) => {
  return (
    <li className="board-details">
      <button
        type="button"
        className={`board-select-btn ${isSelected ? "selected" : ""}`}
        onClick={() => getSelectedBoardCards(board)}
        aria-pressed={isSelected}
      >
        <span className="board-title-row">
          <span className="board-title-text">{board.title}</span>

          {isSelected && (
            <span className="board-checkmark" aria-hidden="true">
              ✓
            </span>
          )}
        </span>

        <span className="board-owner">
          <span aria-hidden="true">♙</span>
          Owner: {board.owner}
        </span>
      </button>

      <button
        type="button"
        className="delete-board-btn"
        onClick={() => handleDeleteBoard(board.board_id)}
        aria-label={`Delete ${board.title} board`}
        title="Delete board"
      >
        <span aria-hidden="true">🗑️</span>
      </button>
    </li>
  );
};

export default Board;
