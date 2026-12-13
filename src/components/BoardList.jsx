import PropTypes from 'prop-types'; 
import './BoardList.css';
import Board from './Board.jsx';

const BoardList = ({ boards }) => {
    
    const getBoardList = (boards) => {

        return boards.map((board) => {
            return (
                <Board
                    key = {board.id}
                    id = {board.id}
                    title = {board.title}
                    owner = {board.owner}
                />
            )
    }
    )
    };
    return (
        <ul>
        {getBoardList(boards)}
        </ul>
    )
};

BoardList.propTypes = {
    boards: PropTypes.arrayOf(
        PropTypes.shape({
            id : PropTypes.number.isRequired,
            title: PropTypes.string.isRequired,
            owner: PropTypes.string.isRequired
        })
    ).isRequired
}

export default BoardList;