import PropTypes from 'prop-types';
import './Board.css';

const Board = ({ title, owner }) => {
    return (
        <li className="board-details">
        <h2>{title}</h2>
        <p>Created by {owner}</p>
        </li>
    );
}

Board.propTypes = {
    board: PropTypes.shape({
        id: PropTypes.number.isRequired,
        title: PropTypes.string.isRequired,
        owner: PropTypes.string.isRequired
    }).isRequired
}

export default Board;