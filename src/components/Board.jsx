
import PropTypes from "prop-types";
import "./Board.css";

const Board = ({ board, onSelectBoard, isSelected }) => {
  return (
    <li className="board-details">
      <button
        type="button"
        className={`board-select-btn ${isSelected ? "selected" : ""}`}
        onClick={() => onSelectBoard(board)}
      >
        <div className="board-title-row">
          <h3>{board.title}</h3>

          {isSelected && (
            <span className="board-checkmark">✓</span>
          )}
        </div>

        <p className="board-owner">
          <span>♙</span>
          Owner: {board.owner}
        </p>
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
};

Board.defaultProps = {
  isSelected: false,
};

export default Board;


// import PropTypes from "prop-types";
// import "./Board.css";

// const Board = ({ board, onSelectBoard }) => {
//   return (
//     <li className="board-details">
//       <button
//         type="button"
//         className="board-select-btn"
//         onClick={() => onSelectBoard(board)}
//       >
//         <h2>{board.title}</h2>
//         <p>Created by {board.owner}</p>
//       </button>
//     </li>
//   );
// };

// Board.propTypes = {
//   board: PropTypes.shape({
//     board_id: PropTypes.number.isRequired,
//     title: PropTypes.string.isRequired,
//     owner: PropTypes.string.isRequired,
//   }).isRequired,
//   onSelectBoard: PropTypes.func.isRequired,
// };

// export default Board;
