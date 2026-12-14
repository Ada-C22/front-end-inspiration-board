import { useState, useEffect } from 'react';
import axios from 'axios';
import CardList from './CardList.jsx';
import NewCardForm from './NewCardForm.jsx';
import './Cards.css';

const kBaseUrl = 'http://localhost:5000'; 

// TEMPORARY: true = fake cards, no back end. Set to False if needed
const USE_TEMP_CARDS = true;

const tempCards = [
  { id: 1, message: "You're like a cup of tea: green!", likes_count: 3 },
  { id: 2, message: "Effort won't betray you.", likes_count: 5 },
  { id: 3, message: 'You have good taste in computers.', likes_count: 0 },
];

const CardsSection = ({ selectedBoard }) => {
  //Fake cards or with an empty list
  const [cards, setCards] = useState(USE_TEMP_CARDS ? tempCards : []);

  // Load cards each time a different board is selected
  useEffect(() => {
    if (USE_TEMP_CARDS) return; 
    axios.get(`${kBaseUrl}/boards/${selectedBoard.id}/cards`)
      .then((response) => setCards(response.data))
      .catch((error) => console.log(error));
  }, [selectedBoard.id]);

  // Create a card, then add it to the list
  const addCard = (cardData) => {
    if (USE_TEMP_CARDS) {
      // fake card with id
      setCards([...cards, { id: Date.now(), likes_count: 0, ...cardData }]);
      return;
    }
    axios.post(`${kBaseUrl}/boards/${selectedBoard.id}/cards`, cardData)
      .then((response) => setCards([...cards, response.data]))
      .catch((error) => console.log(error));
  };

  // +1 on the back end, then swap the updated card into the list
  const likeCard = (cardId) => {
    if (USE_TEMP_CARDS) {
      setCards(cards.map((card) =>
        card.id === cardId ? { ...card, likes_count: card.likes_count + 1 } : card
      ));
      return;
    }
    axios.patch(`${kBaseUrl}/cards/${cardId}/like`)
      .then((response) => {
        setCards(cards.map((card) => (card.id === cardId ? response.data : card)));
      })
      .catch((error) => console.log(error));
  };

  // Delete on the back end, then remove it from the list
  const deleteCard = (cardId) => {
    if (USE_TEMP_CARDS) {
      setCards(cards.filter((card) => card.id !== cardId));
      return;
    }
    axios.delete(`${kBaseUrl}/cards/${cardId}`)
      .then(() => setCards(cards.filter((card) => card.id !== cardId)))
      .catch((error) => console.log(error));
  };

  return (
    <section className="cards-section">
      <CardList
        boardTitle={selectedBoard.title}
        cards={cards}
        onLike={likeCard}
        onDelete={deleteCard}
      />
      <div>
        <h2>Create a New Card</h2>
        <NewCardForm onAddCard={addCard} />
      </div>
    </section>
  );
};

export default CardsSection;