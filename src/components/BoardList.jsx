import "./BoardList.css";
import Board from "./Board.jsx";

const BoardList = ({
  boards = [],
  getSelectedBoardCards,
  selectedBoard,
  handleDeleteBoard,
}) => {
  const getBoardList = () => {
    return boards.map((board) => (
      <Board
        key={board.board_id}
        board={board}
        getSelectedBoardCards={getSelectedBoardCards}
        isSelected={selectedBoard?.board_id === board.board_id}
        handleDeleteBoard={handleDeleteBoard}
      />
    ));
  };

  return (
    <div className="board-list-container">
      <div className="board-list-heading">
        <h2>All Boards</h2>
        <span
          className="board-list-count"
          aria-label={`${boards.length} ${boards.length === 1 ? "board" : "boards"}`}
        >
          {boards.length}
        </span>
      </div>

      {boards.length === 0 ? (
        <p className="board-list-empty">
          No travel boards yet. Create one above!
        </p>
      ) : (
        <ul className="board-list">{getBoardList()}</ul>
      )}
    </div>
  );
};

export default BoardList;
