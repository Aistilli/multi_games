import  { useState } from 'react'
import './TicTacToe.css'

// Type definitions for better type safety
type SquareValue = 'X' | 'O' | null
type Winner = 'X' | 'O' | 'draw' | null
type Board = SquareValue[]

function TicTacToe(): JSX.Element {
  // Step 1: Initialize state variables with TypeScript types
  // - board: array of 9 elements representing the 3x3 grid (null = empty, 'X' or 'O' = player)
  // - isXNext: boolean to track whose turn it is (true = X, false = O)
  // - winner: stores the winner ('X', 'O', 'draw', or null)
  const [board, setBoard] = useState<Board>(Array(9).fill(null))
  const [isXNext, setIsXNext] = useState<boolean>(true)
  const [winner, setWinner] = useState<Winner>(null)

  // Step 2: Function to check if there's a winner
  // This checks all 8 possible winning combinations (3 rows, 3 columns, 2 diagonals)
  // Returns 'X' or 'O' if there's a winner, null otherwise
  const calculateWinner = (squares: Board): 'X' | 'O' | null => {
    const lines: number[][] = [
      [0, 1, 2], // top row
      [3, 4, 5], // middle row
      [6, 7, 8], // bottom row
      [0, 3, 6], // left column
      [1, 4, 7], // middle column
      [2, 5, 8], // right column
      [0, 4, 8], // diagonal top-left to bottom-right
      [2, 4, 6], // diagonal top-right to bottom-left
    ]

    for (let i = 0; i < lines.length; i++) {
      const [a, b, c] = lines[i]
      // Check if all three squares in a line have the same non-null value
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
        return squares[a] as 'X' | 'O' // Type assertion: we know it's not null here
      }
    }
    return null // No winner yet
  }

  // Step 3: Function to check if the board is full (for draw detection)
  const isBoardFull = (squares: Board): boolean => {
    return squares.every((square: SquareValue) => square !== null)
  }

  // Step 4: Handle when a square is clicked
  const handleClick = (index: number): void => {
    // Don't allow moves if:
    // - There's already a winner
    // - The square is already filled
    if (winner || board[index]) {
      return
    }

    // Step 5: Create a new board array with the current move
    const newBoard: Board = [...board] // Create a copy of the board array
    newBoard[index] = isXNext ? 'X' : 'O' // Place X or O based on whose turn it is

    // Step 6: Update the board state
    setBoard(newBoard)

    // Step 7: Check for winner after this move
    const gameWinner = calculateWinner(newBoard)
    if (gameWinner) {
      setWinner(gameWinner)
    } else if (isBoardFull(newBoard)) {
      // Step 8: Check for draw (board full but no winner)
      setWinner('draw')
    } else {
      // Step 9: Switch turns if game continues
      setIsXNext(!isXNext)
    }
  }

  // Step 10: Reset the game to initial state
  const resetGame = (): void => {
    setBoard(Array(9).fill(null))
    setIsXNext(true)
    setWinner(null)
  }

  // Step 11: Render a single square button
  const renderSquare = (index: number): JSX.Element => {
    const squareValue = board[index]
    const squareClass = squareValue ? `square square-${squareValue.toLowerCase()}` : 'square'
    
    return (
      <button
        className={squareClass}
        onClick={() => handleClick(index)}
        disabled={winner !== null || squareValue !== null}
      >
        {squareValue}
      </button>
    )
  }

  // Step 12: Determine status message to display
  const getStatus = (): string => {
    if (winner === 'draw') {
      return "It's a Draw!"
    } else if (winner) {
      return `Winner: ${winner}`
    } else {
      return `Next player: ${isXNext ? 'X' : 'O'}`
    }
  }

  // Step 13: Render the component
  return (
    <div className="tic-tac-toe">
      <div className="status">{getStatus()}</div>
      <div className="board">
        <div className="board-row">
          {renderSquare(0)}
          {renderSquare(1)}
          {renderSquare(2)}
        </div>
        <div className="board-row">
          {renderSquare(3)}
          {renderSquare(4)}
          {renderSquare(5)}
        </div>
        <div className="board-row">
          {renderSquare(6)}
          {renderSquare(7)}
          {renderSquare(8)}
        </div>
      </div>
      <button className="reset-button" onClick={resetGame}>
        Reset Game
      </button>
    </div>
  )
}

export default TicTacToe
