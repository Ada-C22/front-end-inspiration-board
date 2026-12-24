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
          <img src={image_url} alt={message} className="travel-card-image" />
        </div>
      )}

      <div className="travel-card-content">
        <h3 className="travel-card-message">{message}</h3>

        <div className="travel-card-actions">
          <button
            type="button"
            className="like-button"
            onClick={() => handleLike(card_id)}
            aria-label={`Like ${message}. ${likes_count} ${likes_count === 1 ? "like" : "likes"}`}
          >
            <span aria-hidden="true">♡</span>
            <span>{likes_count}</span>
          </button>

          <button
            type="button"
            className="delete-card-button"
            onClick={() => handleDeleteCard(card_id)}
            aria-label={`Delete ${message}`}
          >
            Delete
          </button>
        </div>
      </div>
    </li>
  );
};

export default Card;
