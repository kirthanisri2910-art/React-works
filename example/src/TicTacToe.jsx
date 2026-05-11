import { useState } from "react";

function TicTacToe() {
  const [board, setBoard] = useState(Array(9).fill(""));
  const [player, setPlayer] = useState("X");
  const [winner, setWinner] = useState(null);
  const [winLine, setWinLine] = useState([]);

  function handleClick(index) 
  {
    if (board[index] !== "" || winner) return;

    const newBoard = [...board];
    newBoard[index] = player;
    setBoard(newBoard);

    const result = checkWinner(newBoard);
    if (result) 
    {
      setWinner(result.winner);
      setWinLine(result.line);
    } 
    else
    {
      setPlayer(player === "X" ? "O" : "X");
    }
  }

  function checkWinner(b) {
    const lines = [
      [0,1,2],[3,4,5],[6,7,8],
      [0,3,6],[1,4,7],[2,5,8],
      [0,4,8],[2,4,6],
    ];

    for (let line of lines)
    {
      const [a, b1, c] = line;
      if (b[a] && b[a] === b[b1] && b[a] === b[c])
     {
        return { winner: b[a], line: line };
     }
    }
    return null;
  }

  function restart()
   {
    setBoard(Array(9).fill(""));
    setPlayer("X");
    setWinner(null);
    setWinLine([]);
  }

  return (
    <div style={{ textAlign: "center" ,backgroundColor:"pink"}}>
      <h1 style={{ color: "purple" ,fontSize:"50px"}}>Tic Tac Toe</h1>

      <h3 style={{ color: winner ? "green" : "black",fontSize:"30px" }}>
        {winner
          ? `Winner: ${winner} `
          : board.every((cell) => cell !== "")
          ? "It's a Draw"
          :`Current Player: ${player}`}
      </h3>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 100px)",
          gap: "5px",
          justifyContent: "center",
        }}
      >
        {board.map((value, index) => (
          <button
            key={index}
            onClick={() => handleClick(index)}
            style={{
              width: "100px",
              height: "100px",
              fontSize: "30px",
              fontWeight: "bold",
              color:
                value === "X"
                  ? "#ff4d4d"
                  : value === "O"
                  ? "#4da6ff"
                  : "#000",
              backgroundColor: winLine.includes(index)
                ? "#90ee90"
                : "#fff",
              border: "2px solid #333",
              borderRadius: "8px",
              cursor: "pointer",
            }}
          >
            {value}
          </button>
        ))}
      </div>

      <br />
      <button
        onClick={restart}
        style={{ fontSize: "20px", padding: "10px 20px",backgroundColor:"yellow",}}
      >
        Restart
      </button>
    </div>
  );
}

export default TicTacToe;
