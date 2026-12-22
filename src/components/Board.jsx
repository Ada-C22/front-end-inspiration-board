import PropTypes from "prop-types";
import "./Board.css";

const Board = ({ board, onSelectBoard, isSelected = false, onDeleteBoard }) => {
  return (
    <li className="board-details">
      <button
        type="button"
        className={`board-select-btn ${isSelected ? "selected" : ""}`}
        onClick={() => onSelectBoard(board)}
      >
        <div className="board-title-row">
          <h3>{board.title}</h3>

          {isSelected && <span className="board-checkmark">✓</span>}
        </div>

        <p className="board-owner">
          <span>♙</span>
          Owner: {board.owner}
        </p>
      </button>
      <button
        type="button"
        className="delete-board-btn"
        onClick={(event) => {
          event.stopPropagation();
          onDeleteBoard(board.board_id);
        }}
        aria-label={`Delete ${board.title} board`}
        title="Delete board"
      >
        🗑️
      </button>
    </li>
  );
};

Board.propTypes = {
  board: PropTypes.shape({
    board_id: PropTypes.number.isRequired,
    title: PropTypes.string.isRequired,
    owner: PropTypes.string.isRequired,
  }).isRequired,
  onSelectBoard: PropTypes.func.isRequired,
  isSelected: PropTypes.bool,
  onDeleteBoard: PropTypes.func.isRequired,
};

export default Board;
