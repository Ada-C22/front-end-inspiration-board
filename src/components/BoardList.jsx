import PropTypes from "prop-types";
import "./BoardList.css";
import Board from "./Board.jsx";

const BoardList = ({ boards, onSelectBoard, selectedBoard, onDeleteBoard }) => {
  const getBoardList = () => {
    return boards.map((board) => (
      <Board
        key={board.board_id}
        board={board}
        onSelectBoard={onSelectBoard}
        isSelected={
          selectedBoard?.board_id === board.board_id
        }
        onDeleteBoard={onDeleteBoard}
      />
    ));
  };

  return (
    <div className="board-list-container">
      <div className="board-list-heading">
        <h2>All Boards</h2>
        <span className="board-list-count">{boards.length}</span>
      </div>

      <ul className="board-list">
        {getBoardList()}
      </ul>
    </div>
  );
};
  BoardList.propTypes = {
  boards: PropTypes.arrayOf(
  PropTypes.shape({
  board_id: PropTypes.number.isRequired,
  title: PropTypes.string.isRequired,
  owner: PropTypes.string.isRequired,
  })
  ).isRequired,
  onSelectBoard: PropTypes.func.isRequired,
  selectedBoard: PropTypes.object,
  onDeleteBoard: PropTypes.func.isRequired,
  };

export default BoardList;
