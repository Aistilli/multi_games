import React from 'react'
import TicTacToe from './components/TicTacToe'
import './App.css'

function App(): JSX.Element {
  return (
    <div className="app">
      <h1>Tic Tac Toe</h1>
      <TicTacToe />
    </div>
  )
}

export default App
