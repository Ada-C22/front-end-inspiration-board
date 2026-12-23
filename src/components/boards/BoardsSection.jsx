import { useState, useEffect } from 'react';
import axios from 'axios';
import BoardList from './BoardList.jsx';
import NewBoardForm from './NewBoardForm.jsx';
import './Boards.css';

const BASE_URL = import.meta.env.VITE_APP_BACKEND_URL;

const BoardsSection = ({ selectedBoard, onBoardSelect }) => {
  const [boardsData, setBoardsData] = useState([]);
  const [isBoardFormVisible, setIsBoardFormVisible] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  // Get all boards
  useEffect(() => {
    axios.get(`${BASE_URL}/boards`)
      .then((response) => {
        setBoardsData(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  // Create a new board
  const createNewBoard = (title, owner) => {
    return axios.post(`${BASE_URL}/boards`, {
      title: title,
      owner: owner,
    })
      .then((response) => {
        setBoardsData((previousBoards) => [
          ...previousBoards,
          response.data,
        ]);
      });
  };

  // Show or hide the new board form
  const toggleBoardForm = () => {
    setIsBoardFormVisible(!isBoardFormVisible);
  };

  // Filter boards by title
  const filteredBoards = boardsData.filter((board) => {
    return board.title.toLowerCase().includes(searchTerm.toLowerCase());
  });

  return (
    <section className="boards-section">

      <div className="boards-column">
        <h2>Boards</h2>

        <input
          className="board-search"
          type="text"
          placeholder="Search boards..."
          aria-label="Search boards"
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
        />

        {filteredBoards.length === 0 ? (
          <p className="no-boards-message">
            No boards found.
          </p>
        ) : (
          <BoardList
            boardsData={filteredBoards}
            selectedBoard={selectedBoard}
            onBoardSelect={onBoardSelect}
          />
        )}
      </div>

      <div className="selected-board">
        <h2>Selected Board</h2>

        {selectedBoard ? (
          <div className="selected-board-info">
            <h3>{selectedBoard.title}</h3>
            <p>Created by {selectedBoard.owner}</p>
          </div>
        ) : (
          <p>No board selected</p>
        )}
      </div>

      <div className="board-form-column">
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
      </div>

    </section>
  );
};

export default BoardsSection;