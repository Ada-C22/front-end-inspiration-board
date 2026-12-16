import "./App.css";
// import data from "./data/sampleData.json";
import { useState, useEffect } from "react";
import BoardList from "./components/BoardList.jsx";
import NewBoardForm from "./components/NewBoardForm.jsx";
import CardList from "./components/CardList.jsx";
import NewCardForm from "./components/NewCardForm.jsx";
import axios from "axios";

const baseURL = "https://back-end-inspiration-board-s582.onrender.com";
const presignedLambdaURL = import.meta.env.VITE_PRESIGNED_URL;

const getAllBoardsAPI = () => {
  return axios.get(`${baseURL}/boards`).then((response) => response.data);
};

const convertFromAPI = (boardApi) => {
  const newBoard = {
    ...boardApi,
  };

  return newBoard;
};

const createBoardApi = (data) => {
  return axios.post(`${baseURL}/boards`, data).then((result) => {
    return convertFromAPI(result.data);
  });
};

const getSelectedBoardApi = (board_id) => {
  return axios
    .get(`${baseURL}/boards/${board_id}/cards`)
    .then((response) => response.data);
};

const createCardApi = async (board_id, data) => {
  let imageUrl = null;
  if (data.image) {
    const presignResponse = await axios.get(presignedLambdaURL, {
      params: { filename: data.image.name, content_type: data.image.type },
    });

    const uploadUrl = presignResponse.data;

    await axios.put(uploadUrl, data.image, {
      headers: { "Content-Type": data.image.type },
    });

    imageUrl = uploadUrl.split("?")[0];
  }
  const response = await axios.post(`${baseURL}/boards/${board_id}/cards`, {
    message: data.message,
    image_url: imageUrl,
  });
  return convertFromAPI(response.data);
};

const likeCardApi = (cardId) => {
  return axios
    .patch(`${baseURL}/cards/${cardId}/like`)
    .then((response) => response.data);
};

function App() {
  const [boardData, setBoardData] = useState([]);
  const [boardError, setBoardError] = useState("");
  const [isBoardFormVisible, setIsBoardFormVisible] = useState(true);
  const [selectedBoard, setSelectedBoard] = useState(null);
  const [cardData, setCardData] = useState([]);
  const [cardError, setCardError] = useState("");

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

  const handleSelectBoard = (board) => {
    getSelectedBoardApi(board.board_id)
      .then((cards) => {
        setSelectedBoard(board);
        setCardData(cards);
        setCardError("");
      })
      .catch((error) => {
        if (error.response?.status === 404) {
          setCardError("Board not found");
        } else if (error.response?.status === 500) {
          setCardError("Unable to load cards for the selected board.");
        } else setCardError("Currently unable to reach the server");
        setCardData([]);
      });
  };

  const handleNewCard = (data) => {
    if (!selectedBoard) {
      setCardError("Please select a board before creating a card.");
      return;
    }
    createCardApi(selectedBoard.board_id, data)
      .then((newCard) => {
        setCardData((cardData) => [...cardData, newCard]);
        setCardError("");
      })
      .catch((error) => {
        // console.error(error);
        if (error.response?.status === 400) {
          setCardError("Your input is invalid or missing");
        } else if (error.response?.status === 500) {
          setCardError("Server error. Please try again");
        } else setCardError("Currently unable to reach the server");
      });
  };

  const handleDeleteCard = (id) => {
    axios
      .delete(`${baseURL}/cards/${id}`)
      .then(() => {
        setCardData((previousCards) =>
          previousCards.filter((card) => card.card_id !== id),
        );
      })
      .catch((error) => {
        if (error.response?.status === 404) {
          setCardError("Card does not exist");
        } else setCardError("Currently unable to reach the server");
      });
  };

  const handleLike = (cardId) => {
    likeCardApi(cardId)
      .then((updatedCard) => {
        setCardData((previousCards) =>
          previousCards.map((card) =>
            card.card_id === cardId ? updatedCard : card,
          ),
        );
        setCardError("");
      })
      .catch((error) => {
        if (error.response?.status === 404) {
          setCardError("Card not found");
        } else if (error.response?.status === 500) {
          setCardError("Server error. Please try again");
        } else setCardError("Currently unable to reach the server");
      });
  };

  useEffect(() => {
    getAllBoards();
  }, []);

return (
  <div className="app-shell">
    {/* Header */}
    <header className="app-header">
      <div className="app-brand">
        <div className="app-brand-icon">◎</div>
        <div>
          <h1>Travel Inspiration Board</h1>
          <p className="app-subtitle">
            Explore the World — Save Your Travel Dreams
          </p>
        </div>
      </div>

      <div className="header-actions">
        <span className="header-pill">
          📍 {selectedBoard
            ? `Active: ${selectedBoard.title}`
            : "Explore your next adventure"}
        </span>
      </div>
    </header>

    {/* Main Layout */}
    <div className="app-layout">

      {/* Left Sidebar */}
      <aside className="sidebar">

        {/* New Board Form */}
        <section className="panel">
          <div className="panel-heading">
            <h2>New Board</h2>

            <button
              className="toggle-form-button"
              type="button"
              onClick={() => {
                setIsBoardFormVisible((prev) => !prev);
                setBoardError("");
              }}
            >
              {isBoardFormVisible ? "Hide Form" : "Show Form"}
            </button>
          </div>

          {isBoardFormVisible && (
            <NewBoardForm onAddBoardCallback={handleNewBoard} />
          )}

          {boardError && (
            <p className="error-message">{boardError}</p>
          )}
        </section>

        {/* All Boards */}
        <section className="panel">
          <BoardList
            boards={boardData}
            onSelectBoard={handleSelectBoard}
            selectedBoard={selectedBoard}
          />
        </section>

      </aside>

      {/* Right Main Content */}
      <main className="main-content">

        {!selectedBoard ? (
          <div className="card-list-empty">
            <h2>Welcome to Explore the World!</h2>
            <p>Select a travel board to see your inspiration cards.</p>
          </div>
        ) : (
          <section className="board">

            {/* Board Header */}
            <div className="board-header">
              <div>
                <h2 className="board-title">
                  {selectedBoard.title}
                </h2>

                <p className="board-owner">
                  👤 Curated by{" "}
                  <strong>
                    {selectedBoard.owner}
                  </strong>
                </p>
              </div>

              <span className="board-count">
                {cardData.length} inspiration cards
              </span>
            </div>

            {/* Add Card Form */}
            <NewCardForm
              onAddCardCallback={handleNewCard}
            />

            {cardError && (
              <p className="error-message">{cardError}</p>
            )}

            {/* Inspiration Cards */}
            <CardList
              cards={cardData}
              handleDeleteCard={handleDeleteCard}
              handleLike={handleLike}
            />

          </section>
        )}

      </main>
    </div>
  </div>
);
}
export default App;
//     <div className="app-shell">
//       <header className="app-header">
//         <div className="app-brand">
//         <div className="app-brand-icon">◎</div>
//         <div>
//         <h1> Travel Destination Ideas</h1>
//           <p className="app-subtitle">
//             Explore the World — Save Your Travel Dreams
//           </p>
//         </div>
//       </div>

//         <div className="header-actions">
//         <span className="header-pill">
//            {selectedBoard
//             ? `Active: ${selectedBoard.title}`
//             : "Explore your next adventure"}
//         </span>
//       </div>
      
//       </header>
            
// {/* {/*             
//       <main>
        
//         <div>
//           {isBoardFormVisible && (
//             <NewBoardForm onAddBoardCallback={handleNewBoard} />
//           )}
//           {boardError && <p className="error-message">{boardError}</p>}
//         </div>
//         <button
//           type="button"
//           onClick={() => {
//             setIsBoardFormVisible((prev) => !prev);
//             setBoardError("");
//           }}
//         >
//           {isBoardFormVisible ? "Hide New Board Form" : "Show New Board Form"}
//         </button>
//         {!selectedBoard && <h2>Select a Board from the Board List!</h2>}
//         <BoardList boards={boardData} onSelectBoard={handleSelectBoard} />
//         {selectedBoard && (
//           <div>
//             <h2>
//               {selectedBoard.title} — {selectedBoard.owner}
//             </h2>
//             <CardList
//               cards={cardData}
//               handleDeleteCard={handleDeleteCard}
//               handleLike={handleLike}
//             />
//           </div>
//         )}
//         {cardError && <p className="error-message">{cardError}</p>}
//         <NewCardForm onAddCardCallback={handleNewCard}></NewCardForm>
//       </main>
//     </div>
//   );
// }

// export default App; */}

//  */}



//     {/* Main Layout */}
//     <div className="app-layout">

//       {/* Left Sidebar */}
//       <aside className="sidebar">

//         {/* New Board Form */}
//         <section className="panel">
//           <div className="panel-heading">
//             <h2>New Board</h2>

//             <button
//               className="toggle-form-button"
//               type="button"
//               onClick={() => {
//                 setIsBoardFormVisible((prev) => !prev);
//                 setBoardError("");
//               }}
//             >
//               {isBoardFormVisible ? "Hide Form" : "Show Form"}
//             </button>
//           </div>

//           {isBoardFormVisible && (
//             <NewBoardForm onAddBoardCallback={handleNewBoard} />
//           )}

//           {boardError && (
//             <p className="error-message">{boardError}</p>
//           )}
//         </section>

//         {/* All Boards */}
//         <section className="panel">
//           <BoardList
//             boards={boardData}
//             onSelectBoard={handleSelectBoard}
//           />
//         </section>

//       </aside>

//       {/* Right Main Content */}
//       <main className="main-content">

//         {!selectedBoard ? (
//           <div className="card-list-empty">
//             <h2>Welcome to Explore the World!</h2>
//             <p>Select a travel board to see your inspiration cards.</p>
//           </div>
//         ) : (
//           <section className="board">

//             {/* Board Header */}
//             <div className="board-header">
//               <div>
//                 <h2 className="board-title">
//                   {selectedBoard.title}
//                 </h2>

//                 <p className="board-owner">
//                   👤 Curated by{" "}
//                   <strong>
//                     {selectedBoard.owner}
//                   </strong>
//                 </p>
//               </div>

//               <span className="board-count">
//                 {cardData.length} inspiration cards
//               </span>
//             </div>

//             {/* Add Card Form */}
//             <NewCardForm
//               onAddCardCallback={handleNewCard}
//             />

//             {cardError && (
//               <p className="error-message">{cardError}</p>
//             )}

//             {/* Inspiration Cards */}
//             <CardList
//               cards={cardData}
//               handleDeleteCard={handleDeleteCard}
//               handleLike={handleLike}
//             />

//           </section>
//         )}

//       </main>
//     </div>
//   </div>
// );
