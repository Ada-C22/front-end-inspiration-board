import "./App.css";
import data from "./data/sampleData.json";
import { useState, useEffect } from "react";
import BoardList from "./components/BoardList.jsx";
import NewBoardForm from "./components/NewBoardForm.jsx";
import CardList from "./components/CardList.jsx";
import NewCardForm from "./components/NewCardForm.jsx";
import axios from "axios";

const baseURL = "https://back-end-inspiration-board-s582.onrender.com";

// get all boards
const getAllBoardsAPI = () => {
  return axios.get(`${baseURL}/boards`).then((response) => response.data);
};

const convertFromAPI = (boardApi) => {
  const newBoard = {
    ...boardApi,
  };

  return newBoard;
};

// create a new board
const createBoardApi = (data) => {
  return axios.post(`${baseURL}/boards`, data).then((result) => {
    return convertFromAPI(result.data);
  });
};

// const getAllCardsAPI = () => {
//   return axios.get(`${baseURL}/cards`)
// }

function App() {
  const [boardData, setBoardData] = useState([]);
  const [cardData, setCardData] = useState([]);
  const [boardError, setBoardError] = useState("");
  const [isBoardFormVisible, setIsBoardFormVisible] = useState(true);

  const getAllBoards = () => {
    return getAllBoardsAPI().then((boards) => {
      const convertedBoards = boards.map(convertFromAPI);
      setBoardData(convertedBoards);
    });
  };

  const handleNewBoard = (data) => {
    createBoardApi(data)
      .then((newBoard) => {
        setBoardData((boardData) => [...boardData, newBoard]);
        setBoardError("");
      })
      .catch((error) => {
        if (error.response?.status === 400) {
          setBoardError("Your input is invalid or missing");
        } else if (error.response?.status === 500) {
          setBoardError("Server error. Please try again");
        } else setBoardError("Currently unable to reach the server");
      });
  };

  // const getAllCards = () => {
  //   return getAllCardsAPI().then((cards) => {
  //     const convertedCards = cards.map(convertFromAPI);
  //     setCardData(convertedCards);
  //   });
  // };

  const handleDeleteCard = (id) => {
    axios
      .delete(`${baseURL}/cards/${id}`)
      .then(() => {
        setCardData((previousCards) =>
          previousCards.filter((card) => card.id !== id),
        );
      })
      .catch((error) => {
        console.error(`error deleting card ${id}`, error);
      });
  };

  const handleLike = (cardId) => {
    setCardData((previousCards) =>
      previousCards.map((card) =>
        card.id === cardId
          ? { ...card, like_count: (card.like_count || 0) + 1 }
          : card,
      ),
    );
  };

  useEffect(() => {
    getAllBoards();
  }, []);

  return (
    <div className="App">
      <header className="App-header">
        <h1> Travel Destination Ideas</h1>
      </header>
      <main>
        <div>
          {isBoardFormVisible && (
            <NewBoardForm onAddBoardCallback={handleNewBoard} />
          )}
          {boardError && <p className="error-message">{boardError}</p>}
        </div>
        <button
          type="button"
          onClick={() => {
            setIsBoardFormVisible((prev) => !prev);
            setBoardError("");
          }}
        >
          {isBoardFormVisible ? "Hide New Board Form" : "Show New Board Form"}
        </button>
        <BoardList boards={boardData} />
        <CardList
          cards={cardData}
          handleDeleteCard={handleDeleteCard}
          handleLike={handleLike}
        />
        <NewCardForm
          onAddCardCallback={(newCard) => {
            setCardData((currentCards) => [
              ...currentCards,
              {
                ...newCard,
                id: Date.now(),
              },
            ]);
          }}
        ></NewCardForm>
      </main>
    </div>
  );
}

export default App;

// const toggleTaskDone = (taskId) => {
//   const targetTask = tasks.find(task => task.id === taskId)
//   if (targetTask.isComplete) {
//   return taskIsNotCompleteApi(taskId)
//       .then(() => {
//         setTasks(taskData => {
//           return taskData.map(task => task.id === taskId ? {...task, isComplete : !task.isComplete } : task)
//         })
//       })
//       }
//   else {
//     return taskIsCompleteApi(taskId)
//     .then(() => {
//       setTasks(taskData => {
//         return taskData.map(task => task.id === taskId ? { ...task, isComplete : !task.isComplete } : task)
//       })
//     })
//   }
//     };

// const taskIsCompleteApi = taskId => {
//   return axios.patch(`${deployedURL}/tasks/${taskId}/mark_complete`);
// };
