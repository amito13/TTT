import './Status.css'

const Status = ({
  winner,
  isXTurn,
  board,
  resetGame,
}) => {
  const isDraw =
    !winner && board.every((square) => square !== null)

  return (
    <div className="status-container">
      <h2 className="status-text">
        {winner
          ? `Winner: ${winner}`
          : isDraw
          ? 'Match Draw!'
          : `Turn: ${isXTurn ? 'X' : 'O'}`}
      </h2>

      <button className="reset-btn" onClick={resetGame}>
        Restart Game
      </button>
    </div>
  )
}

export default Status