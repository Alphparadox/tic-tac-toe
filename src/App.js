import { useState } from 'react';
import './App.css'
function Square({ value, onClick }) {
  return (
    <button className="square" onClick={onClick}>
      {value}
    </button>
  );
}

function Board({ squares, xIsNext, onPlay }) {
  const winner = calculateWinner(squares);

  function handleClick(index) {
    if (winner || squares[index]) return;

    const updated = Array.from(squares);
    updated[index] = xIsNext ? 'X' : 'O';
    onPlay(updated);
  }

  const status = winner
    ? `Winner: ${winner}`
    : `Next player: ${xIsNext ? 'X' : 'O'}`;

  return (
    <>
      <div className="status">{status}</div>

      {[0, 3, 6].map(row => (
        <div className="board-row" key={row}>
          {[row, row + 1, row + 2].map(i => (
            <Square
              key={i}
              value={squares[i]}
              onClick={() => handleClick(i)}
            />
          ))}
        </div>
      ))}
    </>
  );
}

export default function App() {
  const [history, setHistory] = useState([Array(9).fill(null)]);
  const [move, setMove] = useState(0);

  const xIsNext = move % 2 === 0;
  const current = history[move];

  function handlePlay(nextSquares) {
    const newHistory = history.slice(0, move + 1);
    newHistory.push(nextSquares);
    setHistory(newHistory);
    setMove(newHistory.length - 1);
  }

  function jumpTo(step) {
    setMove(step);
  }

  return (
    <div className="game">
      <Board squares={current} xIsNext={xIsNext} onPlay={handlePlay} />

      <div className="game-info">
        <ol>
          {history.map((_, idx) => (
            <li key={idx}>
              <button onClick={() => jumpTo(idx)}>
                {idx === 0 ? 'Restart game' : `Go to move ${idx}`}
              </button>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

function calculateWinner(squares) {
  const combos = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
  ];

  for (let [a, b, c] of combos) {
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a];
    }
  }
  return null;
}
