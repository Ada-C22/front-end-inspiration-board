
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
      {image_url && (
        <div className="travel-card-image-container">
          <img
            src={image_url}
            alt={message}
            className="travel-card-image"
          />
        </div>
      )}

      <div className="travel-card-content">
        <h2 className="travel-card-message">{message}</h2>

        <div className="travel-card-actions">
          <button
            type="button"
            className="like-button"
            onClick={() => handleLike(card_id)}
            aria-label={`Like ${message}. ${likes_count} likes`}
          >
            <span aria-hidden="true">♡</span>
            <span>{likes_count}</span>
          </button>

          <button
            type="button"
            className="delete-card-button"
            onClick={() => handleDeleteCard(card_id)}
          >
            Delete
          </button>
        </div>
      </div>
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

// import PropTypes from "prop-types";
// import "./Card.css";

// const Card = ({
//   card_id,
//   message,
//   image_url,
//   likes_count,
//   handleDeleteCard,
//   handleLike,
// }) => {
//   return (
//     <li className="card-details">
//       <h2>{message}</h2>
//       {image_url && (
//         <div className="travel-card">
//           <img src={image_url} alt={message} className="travel-card-image" />
//         </div>
//       )}

//       <button type="button" onClick={() => handleLike(card_id)}>
//         ❤️ {likes_count}
//       </button>
//       <button
//         type="button"
//         className="cards__item__remove button"
//         onClick={() => handleDeleteCard(card_id)}
//       >
//         Delete card
//       </button>
//     </li>
//   );
// };

// Card.propTypes = {
//   card_id: PropTypes.number.isRequired,
//   message: PropTypes.string.isRequired,
//   image_url: PropTypes.string,
//   handleDeleteCard: PropTypes.func.isRequired,
//   handleLike: PropTypes.func.isRequired,
//   likes_count: PropTypes.number.isRequired,
// };

// export default Card;
