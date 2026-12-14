import PropTypes from "prop-types";
import "./Card.css";

const Card = ({ message }) => {
  return (
    <li className="card-details">
      <h2>{message}</h2>
      <button>+1 Like card</button>
      <button>Delete card</button>
    </li>
  );
};

Card.propTypes = {
  card: PropTypes.shape({
    id: PropTypes.number.isRequired,
    message: PropTypes.string.isRequired,
  }).isRequired,
};

export default Card;
