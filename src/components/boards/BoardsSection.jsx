import { useState } from 'react';
import BoardList from './BoardList.jsx';
import './Boards.css';

const BoardsSection = ({ selectedBoard, onBoardSelect }) => {
  // Temporary mock data
  const [boardsData] = useState([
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
    </section>
  );
};

export default BoardsSection;