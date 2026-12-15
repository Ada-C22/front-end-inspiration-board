import PropTypes from "prop-types";
import "./CardList.css";
import Card from "./Card.jsx";

const CardList = ({ cards, handleDeleteCard, handleLike }) => {
  const getCardList = (cards) => {
    return cards.map((card) => {
      return (
        <Card
          key={card.id}
          id={card.id}
          message={card.message}
          cover_image={card.cover_image}
          handleDeleteCard={handleDeleteCard}
          handleLike={handleLike}
          like_count={card.like_count}
          // likeCount={likeCount}
        />
      );
    });
  };
  return <ul>{getCardList(cards)}</ul>;
};

CardList.propTypes = {
  cards: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number.isRequired,
      message: PropTypes.string.isRequired,
      cover_image: PropTypes.img,
    }),
  ).isRequired,
  handleDeleteCard: PropTypes.func.isRequired,
  handleLike: PropTypes.func.isRequired,
  like_count: PropTypes.number,
};

export default CardList;
