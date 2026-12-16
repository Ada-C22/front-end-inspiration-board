import PropTypes from "prop-types";
import "./Board.css";

const Board = ({ board, onSelectBoard }) => {
  return (
    <li className="board-details">
      <button
        type="button"
        className="board-select-btn"
        onClick={() => onSelectBoard(board)}
      >
        <h2>{board.title}</h2>
        <p>Created by {board.owner}</p>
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
};

export default Board;
