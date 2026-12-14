import Card from './Card.jsx';

const CardList = ({ boardTitle, cards, onLike, onDelete }) => {
  return (
    <div>
      <h2>Cards for {boardTitle}</h2>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
        {cards.map((card) => (
          // Key to track each card
          <Card key={card.id} card={card} onLike={onLike} onDelete={onDelete} />
        ))}
      </div>
    </div>
  );
};

export default CardList;