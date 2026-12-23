import { useState } from 'react';
import BoardsSection from './components/boards/BoardsSection.jsx';
import CardsSection from './components/cards/CardsSection.jsx';
import './App.css';

function App() {
  const [selectedBoard, setSelectedBoard] = useState(null);

  // Handle board selection
  const handleBoardSelect = (board) => {
    setSelectedBoard(board);
  };

  return (
    <main className="app">
      <h1>Inspiration Board</h1>

      <BoardsSection
        selectedBoard={selectedBoard}
        onBoardSelect={handleBoardSelect}
      />

      {selectedBoard && (
        <CardsSection
          selectedBoard={selectedBoard}
        />
      )}
    </main>
  );
}

export default App;