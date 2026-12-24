import "./App.css";
import { useState, useEffect } from "react";
import BoardList from "./components/BoardList.jsx";
import NewBoardForm from "./components/NewBoardForm.jsx";
import CardList from "./components/CardList.jsx";
import NewCardForm from "./components/NewCardForm.jsx";
import {
  getAllBoardsApi,
  createBoardApi,
  getSelectedBoardApi,
  getSelectedBoardCardsApi,
  createCardApi,
  likeCardApi,
  deleteCardApi,
  deleteBoardApi,
} from "./api/api.js";

const THEMES = [
  { id: "bali", emoji: "🌴", label: "Bali" },
  { id: "sakura", emoji: "🌸", label: "Sakura" },
  { id: "ocean", emoji: "🌊", label: "Ocean" },
  { id: "desert", emoji: "☀️", label: "Desert" },
  { id: "forest", emoji: "🌿", label: "Forest" },
];

const getErrorMessage = (error, resourceName = "Resource") => {
  const status = error.response?.status;

  if (status === 400) {
    return "Your input is invalid or missing";
  }
  if (status === 404) {
    return `${resourceName} not found`;
  }
  if (status === 500) {
    return "Server error. Please try again";
  }
  return "Currently unable to reach the server";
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
    return getAllBoardsApi()
      .then((boards) => {
        setBoardData(boards);
      })
      .catch((error) => {
        setBoardError(getErrorMessage(error));
      });
  };

  const handleNewBoard = (data) => {
    createBoardApi(data)
      .then((newBoard) => {
        setBoardData((prevBoards) => [...prevBoards, newBoard]);
        setBoardError("");
      })
      .catch((error) => {
        setBoardError(getErrorMessage(error, "Board"));
      });
  };

  const handleDeleteBoard = (boardId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this travel board?",
    );

    if (!confirmDelete) return;
    deleteBoardApi(boardId)
      .then(() => {
        setBoardData((prevBoards) =>
          prevBoards.filter((board) => board.board_id !== boardId),
        );
        setBoardError("");

        if (selectedBoard?.board_id === boardId) {
          setSelectedBoard(null);
          setCardData([]);
        }
      })
      .catch((error) => {
        setBoardError(getErrorMessage(error, "Board"));
      });
  };

  const getSelectedBoardCards = (board) => {
    Promise.all([
      getSelectedBoardApi(board.board_id),
      getSelectedBoardCardsApi(board.board_id),
    ])
      .then(([fetchedBoard, fetchedCards]) => {
        setSelectedBoard(fetchedBoard);
        setCardData(fetchedCards);
        setBoardError("");
        setCardError("");
      })
      .catch((error) => {
        setBoardError(getErrorMessage(error, "Board"));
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
        setCardData((prevCards) => [...prevCards, newCard]);
        setCardError("");
      })
      .catch((error) => {
        setCardError(getErrorMessage(error, "Card"));
      });
  };

  const handleDeleteCard = (cardId) => {
    deleteCardApi(cardId)
      .then(() => {
        setCardData((prevCards) =>
          prevCards.filter((card) => card.card_id !== cardId),
        );
        setCardError("");
      })
      .catch((error) => {
        setCardError(getErrorMessage(error, "Card"));
      });
  };

  const handleLike = (cardId) => {
    likeCardApi(cardId)
      .then((updatedCard) => {
        setCardData((prevCards) =>
          prevCards.map((card) =>
            card.card_id === cardId ? updatedCard : card,
          ),
        );
        setCardError("");
      })
      .catch((error) => {
        setCardError(getErrorMessage(error, "Card"));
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
      <header className="app-header">
        <div className="app-brand">
          <div className="app-brand-icon" aria-hidden="true">
            ◎
          </div>
          <div>
            <h1>Travel Inspiration Board</h1>
            <p className="app-subtitle">
              Explore the World — Save Your Travel Dreams & Collect Memories!
            </p>
          </div>
        </div>

        <div className="header-actions">
          <span className="header-pill">
            <span aria-hidden="true">📍</span>{" "}
            {selectedBoard
              ? `Active: ${selectedBoard.title}`
              : "Explore your next adventure"}
          </span>
        </div>
      </header>

      <section className="theme-section">
        <div className="theme-title">
          <span aria-hidden="true">✦</span>
          <div>
            <h2>Choose Your Travel Mood</h2>
            <p>Pick a color palette for your next adventure</p>
          </div>
        </div>

        <div className="theme-palette">
          {THEMES.map((themeOption) => (
            <button
              key={themeOption.id}
              type="button"
              className={`palette-btn ${themeOption.id} ${theme === themeOption.id ? "active" : ""}`}
              onClick={() => handleThemeChange(themeOption.id)}
              aria-pressed={theme === themeOption.id}
            >
              <span className="palette-dots" aria-hidden="true">
                <i></i>
                <i></i>
                <i></i>
              </span>
              <span aria-hidden="true">{themeOption.emoji}</span>
              <span> {themeOption.label}</span>
            </button>
          ))}
        </div>
      </section>

      <div className="app-layout">
        <aside className="sidebar">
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
                aria-expanded={isBoardFormVisible}
              >
                {isBoardFormVisible ? "Hide Form" : "Show Form"}
              </button>
            </div>

            {isBoardFormVisible && (
              <NewBoardForm onAddBoardCallback={handleNewBoard} />
            )}

            {boardError && (
              <p className="error-message" role="alert">
                {boardError}
              </p>
            )}
          </section>

          <section className="panel">
            <BoardList
              boards={boardData}
              getSelectedBoardCards={getSelectedBoardCards}
              selectedBoard={selectedBoard}
              handleDeleteBoard={handleDeleteBoard}
            />
          </section>
        </aside>

        <main className="main-content">
          {!selectedBoard ? (
            <div className="card-list-empty">
              <h2>Welcome to Explore the World!</h2>
              <p>Select a travel board to see your inspiration cards.</p>
            </div>
          ) : (
            <section className="board">
              <div className="board-header">
                <div>
                  <h2 className="board-title">{selectedBoard.title}</h2>

                  <p className="board-owner">
                    <span aria-hidden="true">👤</span> Curated by{" "}
                    <strong>{selectedBoard.owner}</strong>
                  </p>
                </div>

                <span className="board-count">
                  {cardData.length} inspiration{" "}
                  {cardData.length === 1 ? "card" : "cards"}
                </span>
              </div>

              <NewCardForm onAddCardCallback={handleNewCard} />

              {cardError && (
                <p className="error-message" role="alert">
                  {cardError}
                </p>
              )}

              <div className="sort-bar">
                <label htmlFor="sort-cards" className="sort-label">
                  Sort by
                </label>
                <select
                  id="sort-cards"
                  className="sort-select"
                  value={sortBy}
                  onChange={handleSortBy}
                  aria-label="Sort inspiration cards"
                >
                  <option value="card_id">ID (Default)</option>
                  <option value="alphabetical">Alphabetical</option>
                  <option value="likes_count">Most Likes</option>
                </select>
              </div>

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
