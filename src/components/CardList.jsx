import PropTypes from "prop-types";
import "./CardList.css";
import Card from "./Card.jsx";

const CardList = ({ cards }) => {
  const getCardList = (cards) => {
    return cards.map((card) => {
      return <Card key={card.id} id={card.id} message={card.message} />;
    });
  };
  return <ul>{getCardList(cards)}</ul>;
};

CardList.propTypes = {
  cards: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number.isRequired,
      message: PropTypes.string.isRequired,
    }),
  ).isRequired,
};

export default CardList;
