import PropTypes from "prop-types";
import "./Card.css";

// const ChatEntry = ({
//   sender,
//   body,
//   timeStamp,
//   toggleHeart,
//   id,
//   liked,
//   vladimirColor,
//   estragonColor,
// }) => {
//   const heartClicked = () => {
//     toggleHeart(id);
//   };

const Card = ({
  id,
  message,
  cover_image,
  handleDeleteCard,
  handleLike,
  like_count,
}) => {
  return (
    <li className="card-details">
      <h2>{message}</h2>
      <div className="travel-card">
        {cover_image && (
          <img src={cover_image} alt={message} className="travel-card-image" />
        )}
      </div>

      <button onClick={() => handleLike(id)}>❤️ {like_count}</button>
      <button
        className="cards__item__remove button"
        onClick={() => handleDeleteCard(id)}
      >
        Delete card
      </button>
    </li>
  );
};

Card.propTypes = {
  id: PropTypes.number.isRequired,
  message: PropTypes.string.isRequired,
  cover_image: PropTypes.string,
  handleDeleteCard: PropTypes.func.isRequired,
  handleLike: PropTypes.func.isRequired,
  like_count: PropTypes.number,
};

export default Card;
