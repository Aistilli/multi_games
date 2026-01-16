# Tic Tac Toe Game in React + TypeScript

A simple, interactive Tic Tac Toe game built with React and TypeScript. This project demonstrates React fundamentals including state management, event handling, component composition, and TypeScript type safety.

## Step-by-Step Explanation

### Step 1: Project Setup
- **package.json**: Defines project dependencies (React, ReactDOM, TypeScript) and build tools (Vite)
- **tsconfig.json**: TypeScript configuration with strict type checking enabled
- **vite.config.ts**: Configures Vite to use the React plugin for fast development
- **index.html**: Entry point HTML file that mounts the React app to the `#root` div

### Step 2: Application Structure
- **src/main.tsx**: Entry point that renders the App component into the DOM (with type safety)
- **src/App.tsx**: Main app component that wraps the TicTacToe game component
- **src/components/TicTacToe.tsx**: Core game logic and UI with full TypeScript typing

### Step 3: TypeScript Type Definitions

The game uses custom TypeScript types for type safety:

- **`SquareValue`**: `'X' | 'O' | null` - Represents a single square value
- **`Board`**: `SquareValue[]` - Array type for the 3x3 grid
- **`Winner`**: `'X' | 'O' | 'draw' | null` - Represents game outcome

### Step 4: State Management (TicTacToe Component)

The game uses three state variables managed by React's `useState` hook with TypeScript generics:

1. **`board`**: `useState<Board>` - Array of 9 elements (representing 3x3 grid)
   - `null` = empty square
   - `'X'` = X player's move
   - `'O'` = O player's move

2. **`isXNext`**: `useState<boolean>` - Boolean tracking whose turn it is
   - `true` = X's turn
   - `false` = O's turn

3. **`winner`**: `useState<Winner>` - Stores game result
   - `null` = game in progress
   - `'X'` = X wins
   - `'O'` = O wins
   - `'draw'` = board full, no winner

### Step 5: Winner Detection Logic

The `calculateWinner` function (typed as `(squares: Board) => 'X' | 'O' | null`) checks all 8 possible winning combinations:
- 3 horizontal rows (top, middle, bottom)
- 3 vertical columns (left, middle, right)
- 2 diagonals (top-left to bottom-right, top-right to bottom-left)

It returns the winner ('X' or 'O') if found, or `null` if no winner yet.

### Step 6: Game Flow

1. **Player clicks a square**: `handleClick(index)` is called
2. **Validation**: Checks if square is empty and game isn't over
3. **Update board**: Creates new board array with the move
4. **Check winner**: Calls `calculateWinner()` to see if game is won
5. **Check draw**: If board is full and no winner, set winner to 'draw'
6. **Switch turns**: If game continues, toggle `isXNext`

### Step 7: Rendering

- **`renderSquare(index)`**: Creates a button for each square
  - Shows X or O if filled
  - Disabled if game is over or square is filled
  - Styled differently for X (red) and O (blue)

- **`getStatus()`**: Returns appropriate status message
  - Shows current player's turn
  - Shows winner when game ends
  - Shows draw message

### Step 8: Reset Functionality

The `resetGame()` function resets all state to initial values:
- Board: all squares empty (null)
- Turn: X goes first
- Winner: null (game in progress)

## How to Run

1. Install dependencies:
```bash
npm install
```

2. Start development server:
```bash
npm run dev
```

3. Open your browser to the URL shown (usually http://localhost:5173)

4. Build for production:
```bash
npm run build
```

## Key React & TypeScript Concepts Demonstrated

- **useState Hook**: Managing component state with TypeScript generics
- **Type Safety**: Custom types (SquareValue, Board, Winner) for better code reliability
- **Event Handling**: onClick events on buttons with proper typing
- **Conditional Rendering**: Different UI based on game state
- **Array Methods**: map, every for board manipulation
- **Immutable Updates**: Creating new arrays instead of mutating state
- **Component Composition**: Breaking UI into reusable pieces
- **Type Annotations**: Function return types (`: void`, `: JSX.Element`, `: string`)
- **Type Guards**: TypeScript ensures type safety at compile time

## Game Rules

- Players take turns placing X and O on a 3x3 grid
- First player to get 3 in a row (horizontal, vertical, or diagonal) wins
- If all squares are filled with no winner, it's a draw
- Click "Reset Game" to start over
