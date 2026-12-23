import { useState } from 'react';

const NewCardForm = ({ onAddCard }) => {
  const [message, setMessage] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();   // stop the page from reloading
    onAddCard({ message });   // send data up to CardsSection
    setMessage('');           // clear the input
  };

  return (
    <form onSubmit={handleSubmit}>
      <label>Message</label>
      {/* maxLength keeps messages short, like a sticky note */}
      <input
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        maxLength={40}
        required
      />
      {/* live preview updates as the user types */}
      <p>Preview: {message}</p>
      <input type="submit" value="Submit" />
    </form>
  );
};

export default NewCardForm;