import './App.css'

import Board from './component/Board/Board'
import Status from './component/Status/Status'

import useGameLogic from './hooks/useGameLogic'

const App = () => {
  const {
    board,
    winner,
    isXTurn,
    handleClick,
    resetGame,
  } = useGameLogic()

  return (
    <div className="app">
      <h1 className="title">Tic Tac Toe</h1>

      <Status
        winner={winner}
        isXTurn={isXTurn}
        board={board}
        resetGame={resetGame}
      />

      <Board
        board={board}
        handleClick={handleClick}
      />
    </div>
  )
}

export default App