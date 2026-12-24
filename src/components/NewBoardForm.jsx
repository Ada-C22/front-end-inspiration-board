import { useState } from "react";
import "./NewBoardForm.css";

const kNewBoardForm = {
  title: "",
  owner: "",
};

const NewBoardForm = ({ onAddBoardCallback }) => {
  const [newBoard, setNewBoard] = useState(kNewBoardForm);
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setNewBoard((oldData) => ({
      ...oldData,
      [name]: value,
    }));

    setErrorMessage("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const trimmedTitle = newBoard.title.trim();
    const trimmedOwner = newBoard.owner.trim();

    if (!trimmedTitle || !trimmedOwner) {
      setErrorMessage("Please enter both a board title and owner.");
      return;
    }

    onAddBoardCallback({
      title: trimmedTitle,
      owner: trimmedOwner,
    });

    setNewBoard(kNewBoardForm);
    setErrorMessage("");
  };

  return (
    <form onSubmit={handleSubmit} className="new-board-form">
      <div className="new-board-field">
        <label htmlFor="new-board-title">Board Title</label>

        <input
          className="new-board-input"
          name="title"
          id="new-board-title"
          placeholder="e.g. Japan Travel 2027"
          value={newBoard.title}
          onChange={handleChange}
          aria-required="true"
        />
      </div>

      <div className="new-board-field">
        <label htmlFor="new-board-owner">Board Owner</label>

        <input
          className="new-board-input"
          name="owner"
          id="new-board-owner"
          placeholder="Enter your name"
          value={newBoard.owner}
          onChange={handleChange}
          aria-required="true"
        />
      </div>

      {errorMessage && (
        <p className="error-message" role="alert">
          {errorMessage}
        </p>
      )}

      <button className="new-board-submit" type="submit">
        + Create Board
      </button>
    </form>
  );
};

export default NewBoardForm;
