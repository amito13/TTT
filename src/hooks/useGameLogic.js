import { useState } from 'react'
import { checkWinner } from '../utils/checkWinner'

const useGameLogic = () => {
  const [board, setBoard] = useState(Array(9).fill(null))
  const [isXTurn, setIsXTurn] = useState(true)

  const winner = checkWinner(board)

  const handleClick = (index) => {
    // prevent overwrite
    if (board[index] || winner) return

    const newBoard = [...board]

    newBoard[index] = isXTurn ? 'X' : 'O'

    setBoard(newBoard)
    setIsXTurn(!isXTurn)
  }

  const resetGame = () => {
    setBoard(Array(9).fill(null))
    setIsXTurn(true)
  }

  return {
    board,
    winner,
    isXTurn,
    handleClick,
    resetGame,
  }
}

export default useGameLogic