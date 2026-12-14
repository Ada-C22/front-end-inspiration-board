import { useState } from 'react';

const NewBoardForm = ({ createNewBoard }) => {
  const [title, setTitle] = useState('');
  const [owner, setOwner] = useState('');
  const [error, setError] = useState('');

  // Handle form submission
  const handleSubmit = (event) => {
    event.preventDefault();

    // Validate title
    if (title.trim() === '') {
      setError('Board title is required.');
      return;
    }

    // Validate owner
    if (owner.trim() === '') {
      setError('Board owner is required.');
      return;
    }

    // Clear previous error
    setError('');

    // Create a new board
    createNewBoard(title.trim(), owner.trim())
      .then(() => {
        setTitle('');
        setOwner('');
        setError('');
      })
      .catch(() => {
        setError('Unable to create board.');
      });
  };

  return (
    <form className="board-form" onSubmit={handleSubmit}>
      <h2>Create New Board</h2>

      <label htmlFor="board-title">Title</label>
      <input
        id="board-title"
        type="text"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        placeholder="Enter board title"
      />

      <label htmlFor="board-owner">Owner</label>
      <input
        id="board-owner"
        type="text"
        value={owner}
        onChange={(event) => setOwner(event.target.value)}
        placeholder="Enter your name"
      />

      {error && (
        <p className="board-error" role="alert">
          {error}
        </p>
      )}

      <button type="submit">Create Board</button>
    </form>
  );
};

export default NewBoardForm;