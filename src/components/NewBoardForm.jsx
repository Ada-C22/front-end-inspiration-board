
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
        <label htmlFor="new-board-title">
          Board Title
        </label>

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
        <label htmlFor="new-board-owner">
          Owner name
        </label>

        <input
          className="new-board-input"
          name="owner"
          id="new-board-owner"
          placeholder="Enter your name"
          value={newBoard.owner}
          onChange={handleChange}
        />
      </div>

      {errorMessage && (
        <p className="form-error">{errorMessage}</p>
      )}

      <button
        className="new-board-submit"
        type="submit"
      >
        + Create Board
      </button>

    </form>
  );
};

NewBoardForm.propTypes = {
  onAddBoardCallback: PropTypes.func.isRequired,
};

export default NewBoardForm;

// import { useState } from "react";
// import PropTypes from "prop-types";
// import "./NewBoardForm.css";

// const kNewBoardForm = {
//   title: "",
//   owner: "",
// };

// const NewBoardForm = ({ onAddBoardCallback }) => {
//   const [newBoard, setNewBoard] = useState(kNewBoardForm);
//   const [errorMessage, setErrorMessage] = useState("");

//   const handleChange = (e) => {
//     const fieldName = e.target.name;
//     const value = e.target.value;
//     setNewBoard((oldData) => ({ ...oldData, [fieldName]: value }));
//     if (errorMessage) {
//       setErrorMessage("");
//     }
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     if (!newBoard.owner.trim() || !newBoard.title.trim()) {
//       setErrorMessage("Please enter a valid title and owner");
//       return;
//     }

//     onAddBoardCallback({
//       title: newBoard.title.trim(),
//       owner: newBoard.owner.trim(),
//     });
//     setNewBoard(kNewBoardForm);
//     setErrorMessage("");
//   };

//   return (
//     <form onSubmit={handleSubmit} className="new-board__form">
//       <section>
//         <h2>Create a new board</h2>
//         <div className="new-board__fields">
//           <label htmlFor="new-board__title">Title</label>
//           <input
//             name="title"
//             id="new-board__title"
//             value={newBoard.title}
//             onChange={handleChange}
//           />
//           <label htmlFor="new-board__owner">Owner</label>
//           <input
//             name="owner"
//             id="new-board__owner"
//             value={newBoard.owner}
//             onChange={handleChange}
//           />
//           {errorMessage && <p className="error-message">{errorMessage}</p>}
//           <button className="button new-board__submit" type="submit">
//             Add Board
//           </button>
//         </div>
//       </section>
//     </form>
//   );
// };

// NewBoardForm.propTypes = {
//   onAddBoardCallback: PropTypes.func.isRequired,
// };

// export default NewBoardForm;
