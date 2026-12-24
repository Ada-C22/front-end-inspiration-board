import "./CardList.css";
import Card from "./Card.jsx";

const CardList = ({ cards = [], handleDeleteCard, handleLike }) => {
  if (cards.length === 0) {
    return (
      <div className="empty-board-message">
        <span className="empty-board-icon" aria-hidden="true">
          🌍
        </span>
        <h3>Your travel board is waiting!</h3>
        <p>
          No inspiration cards yet. Add your favorite destinations, travel
          memories, and places you'd love to visit.
        </p>
      </div>
    );
  }

  return (
    <ul className="card-list">
      {cards.map((card) => (
        <Card
          key={card.card_id}
          card_id={card.card_id}
          message={card.message}
          image_url={card.image_url}
          likes_count={card.likes_count}
          handleDeleteCard={handleDeleteCard}
          handleLike={handleLike}
        />
      ))}
    </ul>
  );
};

export default CardList;
