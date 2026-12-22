import "./App.css";
import { useState, useEffect } from "react";
import BoardList from "./components/BoardList.jsx";
import NewBoardForm from "./components/NewBoardForm.jsx";
import CardList from "./components/CardList.jsx";
import NewCardForm from "./components/NewCardForm.jsx";
import axios from "axios";

const baseURL = import.meta.env.VITE_BACKEND_URL;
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
  return axios.post(`${baseURL}/boards`, data).then((response) => {
    return convertFromAPI(response.data);
  });
};

const getSelectedBoardApi = (board_id) => {
  return axios
    .get(`${baseURL}/boards/${board_id}`)
    .then((response) => response.data);
};

const getSelectedBoardCardsApi = (board_id) => {
  return axios
    .get(`${baseURL}/boards/${board_id}/cards`)
    .then((response) => response.data);
};

const createCardApi = async (board_id, data) => {
  let imageUrl = null;
  if (data.image) {
    const presignResponse = await axios.get(presignedLambdaURL, {
      params: { key: data.image.name },
    });

    const uploadUrl = presignResponse.data.presigned_url;

    await axios.put(uploadUrl, data.image, {
      headers: { "Content-Type": "image/jpeg" },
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
  const [sortBy, setSortBy] = useState("card_id");
  const [theme, setTheme] = useState("ocean");

  const handleThemeChange = (selectedTheme) => {
  setTheme(selectedTheme);
};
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

  const handleDeleteBoard = async (boardId) => {
  const confirmDelete = window.confirm(
    "Are you sure you want to delete this travel board?"
  );

  if (!confirmDelete) return;

  try {
    await axios.delete(
      `${import.meta.env.VITE_BACKEND_URL}/boards/${boardId}`
    );

    // Remove only the selected board from frontend state
    setBoardData((previousBoards) =>
      previousBoards.filter(
        (board) => board.board_id !== boardId
      )
    );

    // Clear selection if the deleted board was selected
    if (selectedBoard?.board_id === boardId) {
      setSelectedBoard(null);
    }

  } catch (error) {
    console.error("Error deleting board:", error);
    alert("Unable to delete board. Please try again.");
  }
};

  const getSelectedBoardCards = (board) => {
    Promise.all([
      getSelectedBoardApi(board.board_id),
      getSelectedBoardCardsApi(board.board_id),
    ])
      .then(([board, cards]) => {
        setSelectedBoard(board);
        setCardData(cards);
        setBoardError("");
        setCardError("");
      })
      .catch((error) => {
        if (error.response?.status === 404) {
          setBoardError("Board not found");
          setCardError("Board not found");
        } else if (error.response?.status === 500) {
          setBoardError("Unable to load the selected board.");
          setCardError("Unable to load cards for the selected board.");
        } else {
          setBoardError("Currently unable to reach the server");
          setCardError("Currently unable to reach the server");
        }
        setSelectedBoard(null);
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

  const handleSortBy = (e) => {
    setSortBy(e.target.value);
  };

  const sortedCards = [...cardData].sort((a, b) => {
    if (sortBy === "card_id") {
      return a.card_id - b.card_id;
    } else if (sortBy === "alphabetical") {
      return a.message.localeCompare(b.message);
    } else {
      return b.likes_count - a.likes_count;
    }
  });

  useEffect(() => {
    getAllBoards();
  }, []);

  return (
    <div className="app-shell" data-theme={theme}>
      {/* Header */}
      <header className="app-header">
        <div className="app-brand">
          <div className="app-brand-icon">◎</div>
          <div>
            <h1>Travel Inspiration Board</h1>
            <p className="app-subtitle">
              Explore the World — Save Your Travel Dreams & Collect Memories!
            </p>
          </div>
        </div>

        <div className="header-actions">
          <span className="header-pill">
            📍{" "}
            {selectedBoard
              ? `Active: ${selectedBoard.title}`
              : "Explore your next adventure"}
          </span>
        </div>
      </header>
        
  {/* Travel Theme Palette */}
  <section className="theme-section">
    <div className="theme-title">
      <span>✦</span>
      <div>
        <h3>Choose Your Travel Mood</h3>
        <p>Pick a color palette for your next adventure</p>
      </div>
    </div>

    <div className="theme-palette">

      <button
        className={`palette-btn bali ${theme === "bali" ? "active" : ""}`}
        onClick={() => handleThemeChange("bali")}
      >
        <span className="palette-dots">
          <i></i><i></i><i></i>
        </span>
        🌴 Bali
      </button>

      <button
        className={`palette-btn sakura ${theme === "sakura" ? "active" : ""}`}
        onClick={() => handleThemeChange("sakura")}
      >
        <span className="palette-dots">
          <i></i><i></i><i></i>
        </span>
        🌸 Sakura
      </button>

      <button
        className={`palette-btn ocean ${theme === "ocean" ? "active" : ""}`}
        onClick={() => handleThemeChange("ocean")}
      >
        <span className="palette-dots">
          <i></i><i></i><i></i>
        </span>
        🌊 Ocean
      </button>

      <button
        className={`palette-btn desert ${theme === "desert" ? "active" : ""}`}
        onClick={() => handleThemeChange("desert")}
      >
        <span className="palette-dots">
          <i></i><i></i><i></i>
        </span>
        ☀️ Desert
      </button>

      <button
        className={`palette-btn forest ${theme === "forest" ? "active" : ""}`}
        onClick={() => handleThemeChange("forest")}
      >
        <span className="palette-dots">
          <i></i><i></i><i></i>
        </span>
        🌿 Forest
      </button>

    </div>
  </section>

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

            {boardError && <p className="error-message">{boardError}</p>}
          </section>

          {/* All Boards */}
          <section className="panel">
            <BoardList
              boards={boardData}
              onSelectBoard={getSelectedBoardCards}
              selectedBoard={selectedBoard}
              onDeleteBoard={handleDeleteBoard}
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
                  <h2 className="board-title">{selectedBoard.title}</h2>

                  <p className="board-owner">
                    👤 Curated by <strong>{selectedBoard.owner}</strong>
                  </p>
                </div>

                <span className="board-count">
                  {cardData.length} inspiration cards
                </span>
              </div>

              {/* Add Card Form */}
              <NewCardForm onAddCardCallback={handleNewCard} />

              {cardError && <p className="error-message">{cardError}</p>}

              <select value={sortBy} onChange={handleSortBy}>
                <option value="card_id">Sort by ID</option>
                <option value="alphabetical">Sort by Alphabetical order</option>
                <option value="likes_count">Sort by No. of likes</option>
              </select>

              {/* Inspiration Cards */}
              <CardList
                cards={sortedCards}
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
