const Board = ({ board, onBoardSelect, isSelected }) => {
  return (
    <button
      type="button"
      className={isSelected ? 'board-item selected' : 'board-item'}
      onClick={() => onBoardSelect(board)}
    >
      <h3>{board.title}</h3>
      <p>Created by {board.owner}</p>
    </button>
  );
};

export default Board;