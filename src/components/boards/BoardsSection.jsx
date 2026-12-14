import { useState } from 'react';
import BoardList from './BoardList.jsx';
import NewBoardForm from './NewBoardForm.jsx';
import './Boards.css';

const BoardsSection = ({ selectedBoard, onBoardSelect }) => {
  // Temporary mock data
  const [boardsData, setBoardsData] = useState([
    {
      board_id: 1,
      title: 'Daily Inspiration',
      owner: 'Emma',
    },
    {
      board_id: 2,
      title: 'Programming Jokes',
      owner: 'Anna',
    },
    {
      board_id: 3,
      title: 'Positive Thoughts',
      owner: 'Sarah',
    },
  ]);

  // Control form visibility
  const [isBoardFormVisible, setIsBoardFormVisible] = useState(true);

  // Create a new board
  const createNewBoard = (title, owner) => {
    const newBoard = {
      board_id: Date.now(),
      title: title,
      owner: owner,
    };

    setBoardsData([...boardsData, newBoard]);
  };

  // Show or hide the new board form
  const toggleBoardForm = () => {
    setIsBoardFormVisible(!isBoardFormVisible);
  };

  return (
    <section className="boards-section">
      <h2>Boards</h2>

      <BoardList
        boardsData={boardsData}
        selectedBoard={selectedBoard}
        onBoardSelect={onBoardSelect}
      />

      <div className="selected-board">
        <h2>Selected Board</h2>

        {selectedBoard ? (
          <div>
            <h3>{selectedBoard.title}</h3>
            <p>Created by {selectedBoard.owner}</p>
          </div>
        ) : (
          <p>No board selected</p>
        )}
      </div>

      <button
        type="button"
        className="toggle-board-form-button"
        onClick={toggleBoardForm}
        aria-expanded={isBoardFormVisible}
      >
        {isBoardFormVisible ? 'Hide Form' : 'Show Form'}
      </button>

      {isBoardFormVisible && (
        <NewBoardForm createNewBoard={createNewBoard} />
      )}
    </section>
  );
};

export default BoardsSection;