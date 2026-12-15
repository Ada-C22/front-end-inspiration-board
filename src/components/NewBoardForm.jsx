import { useState } from "react";
import PropTypes from "prop-types";
import "./NewBoardForm.css";

const kNewBoardForm = {
  title: "",
  owner: "",
};

const NewBoardForm = ({ onAddBoardCallback }) => {
  const [newBoard, setNewBoard] = useState(kNewBoardForm);

  const handleChange = (e) => {
    const fieldName = e.target.name;
    const value = e.target.value;
    setNewBoard((oldData) => ({ ...oldData, [fieldName]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!newBoard.title) {
      return;
    }

    setNewBoard(kNewBoardForm);

    onAddBoardCallback({
      id: Date.now(),
      ...newBoard,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="new-board__form">
      <section>
        <h2>Create a new board</h2>
        <div className="new-board__fields">
          <label htmlFor="new-board__title">Title</label>
          <input
            name="title"
            id="new-board__title"
            value={newBoard.title}
            onChange={handleChange}
          />
          <label htmlFor="new-board__owner">Owner</label>
          <input
            name="owner"
            id="new-board__owner"
            value={newBoard.owner}
            onChange={handleChange}
          />
          <button className="button new-board__submit" type="submit">
            Add Board
          </button>
        </div>
      </section>
    </form>
  );
};

NewBoardForm.propTypes = {
  onAddBoardCallback: PropTypes.func.isRequired,
};

export default NewBoardForm;
