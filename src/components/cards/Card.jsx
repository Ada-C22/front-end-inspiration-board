const Card = ({ card, onLike, onDelete }) => {
  return (
    <div style={{ background: '#fff59d', padding: '1rem', width: '150px' }}>
      <p>{card.message}</p>
      <span>{card.likes_count} 💕 </span>
      {/* send this card's id up to CardsSection */}
      <button onClick={() => onLike(card.id)}>+1</button>
      <button onClick={() => onDelete(card.id)}>Delete</button>
    </div>
  );
};

export default Card;