import PropTypes from "prop-types";
import "./Card.css";

const Card = ({
  card_id,
  message,
  image_url,
  likes_count,
  handleDeleteCard,
  handleLike,
}) => {
  return (
    <li className="card-details">
      <h2>{message}</h2>
      {image_url && (
        <div className="travel-card">
          <img src={image_url} alt={message} className="travel-card-image" />
        </div>
      )}

      <button type="button" onClick={() => handleLike(card_id)}>
        ❤️ {likes_count}
      </button>
      <button
        type="button"
        className="cards__item__remove button"
        onClick={() => handleDeleteCard(card_id)}
      >
        Delete card
      </button>
    </li>
  );
};

Card.propTypes = {
  card_id: PropTypes.number.isRequired,
  message: PropTypes.string.isRequired,
  image_url: PropTypes.string,
  handleDeleteCard: PropTypes.func.isRequired,
  handleLike: PropTypes.func.isRequired,
  likes_count: PropTypes.number.isRequired,
};

export default Card;
