import Board from './Board.jsx';

const BoardList = ({ boardsData, selectedBoard, onBoardSelect }) => {
  return (
    <div className="board-list">
      {boardsData.map((board) => (
        <Board
          key={board.board_id}
          board={board}
          onBoardSelect={onBoardSelect}
          isSelected={selectedBoard?.board_id === board.board_id}
        />
      ))}
    </div>
  );
};

export default BoardList;