
import PropTypes from "prop-types";
import "./CardList.css";
import Card from "./Card.jsx";

const CardList = ({ cards, handleDeleteCard, handleLike }) => {
  if (cards.length === 0) {
    return (
      <div className="empty-board-message">
        <span className="empty-board-icon">🌍</span>
        <h3>Your travel board is waiting!</h3>
        <p>
          No inspiration cards yet. Add your favorite destinations,
          travel memories, and places you'd love to visit.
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

CardList.propTypes = {
  cards: PropTypes.arrayOf(
    PropTypes.shape({
      card_id: PropTypes.number.isRequired,
      message: PropTypes.string.isRequired,
      image_url: PropTypes.string,
      likes_count: PropTypes.number.isRequired,
    }),
  ).isRequired,
  handleDeleteCard: PropTypes.func.isRequired,
  handleLike: PropTypes.func.isRequired,
};

export default CardList;


// import PropTypes from "prop-types";
// import "./CardList.css";
// import Card from "./Card.jsx";

// const CardList = ({ cards, handleDeleteCard, handleLike }) => {
//   if (cards.length === 0) {
//     return (
//       <p className="empty-board-message">
//         No cards on this board yet. Add a card using the card form.
//       </p>
//     );
//   }

//   const getCardList = (cards) => {
//     return cards.map((card) => {
//       return (
//         <Card
//           key={card.card_id}
//           card_id={card.card_id}
//           message={card.message}
//           image_url={card.image_url}
//           likes_count={card.likes_count}
//           handleDeleteCard={handleDeleteCard}
//           handleLike={handleLike}
//         />
//       );
//     });
//   };
//   return <ul>{getCardList(cards)}</ul>;
// };

// CardList.propTypes = {
//   cards: PropTypes.arrayOf(
//     PropTypes.shape({
//       card_id: PropTypes.number.isRequired,
//       message: PropTypes.string.isRequired,
//       image_url: PropTypes.string,
//       likes_count: PropTypes.number.isRequired,
//     }),
//   ).isRequired,
//   handleDeleteCard: PropTypes.func.isRequired,
//   handleLike: PropTypes.func.isRequired,
// };

// export default CardList;
