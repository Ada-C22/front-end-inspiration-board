import { useState } from "react";
import PropTypes from "prop-types";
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

    if (!newBoard.title.trim() || !newBoard.owner.trim()) {
      setErrorMessage("Please enter both a board title and owner.");
      return;
    }

    onAddBoardCallback({
      title: newBoard.title.trim(),
      owner: newBoard.owner.trim(),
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
        />
      </div>

      {errorMessage && <p className="form-error">{errorMessage}</p>}

      <button className="new-board-submit" type="submit">
        + Create Board
      </button>
    </form>
  );
};

NewBoardForm.propTypes = {
  onAddBoardCallback: PropTypes.func.isRequired,
};

export default NewBoardForm;
