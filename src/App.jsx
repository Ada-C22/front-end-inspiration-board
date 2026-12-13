import "./App.css";
import data from './data/sampleData.json';
import { useState } from "react";
import BoardList from "./components/BoardList.jsx";
import NewBoardForm from "./components/NewBoardForm.jsx";

function App() {
  //   const VITE_APP_BACKEND_URL = import.meta.env.VITE_APP_BACKEND_URL

  // axios.get(`${VITE_APP_BACKEND_URL}/boards`, {
  // ...
  const [boardData, setBoardData] = useState(data)

  return (
    <div className="App">
      <header className="App-header">
        <h1> Travel Destination Ideas</h1>
      </header>
      <main>
        <div>
          <NewBoardForm onAddBoardCallback={(newBoard) => {
            setBoardData((currentBoards) => [...currentBoards, newBoard]);
          }} />
        </div>
        <BoardList boards={boardData}/>
      </main>
    </div>
  );
}

export default App;
