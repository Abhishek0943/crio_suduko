import { useState } from "react";
import "./App.css";

export default function App() {
  const [grid, setGrid] = useState(Array(9).fill(null).map(() => Array(9).fill("")));
  const [errors, setErrors] = useState(new Set());
  const [message, setMessage] = useState("");

  const handleChange = (r, c, val) => {
    if (val === "" || /^[1-9]$/.test(val)) {
      setGrid((prev) => {
        const copy = prev.map((row) => [...row]);
        copy[r][c] = val;
        return copy;
      });
    }
  };

  const validate = () => {
    const err = new Set();

    // Row check
    for (let r = 0; r < 9; r++) {
      const seen = {};
      for (let c = 0; c < 9; c++) {
        const v = grid[r][c];
        if (v) {
          if (seen[v]) {
            err.add(`${r}-${c}`);
            err.add(`${r}-${seen[v]}`);
          } else {
            seen[v] = c;
          }
        }
      }
    }

    // Column check
    for (let c = 0; c < 9; c++) {
      const seen = {};
      for (let r = 0; r < 9; r++) {
        const v = grid[r][c];
        if (v) {
          if (seen[v]) {
            err.add(`${r}-${c}`);
            err.add(`${seen[v]}-${c}`);
          } else {
            seen[v] = r;
          }
        }
      }
    }

    // Box check
    for (let br = 0; br < 3; br++) {
      for (let bc = 0; bc < 3; bc++) {
        const seen = {};
        for (let r = br * 3; r < br * 3 + 3; r++) {
          for (let c = bc * 3; c < bc * 3 + 3; c++) {
            const v = grid[r][c];
            if (v) {
              if (seen[v]) {
                err.add(`${r}-${c}`);
                err.add(`${seen[v][0]}-${seen[v][1]}`);
              } else {
                seen[v] = [r, c];
              }
            }
          }
        }
      }
    }

    setErrors(err);
    if (err.size > 0) {
      setMessage("❌ Invalid Sudoku! Conflicts found.");
    } else {
      setMessage("✅ Sudoku is valid so far!");
    }
  };

  const clear = () => {
    setGrid(Array(9).fill(null).map(() => Array(9).fill("")));
    setErrors(new Set());
    setMessage("");
  };

  return (
    <div className="page">
      <div className="card">
        <h1 className="title">Sudoku Validator</h1>
        <p className="sub">Enter numbers 1-9 and validate the board.</p>

        <div className="board">
          {grid.map((row, r) =>
            row.map((val, c) => (
              <input
                key={`${r}-${c}`}
                value={val}
                onChange={(e) => handleChange(r, c, e.target.value)}
                className={`cell ${errors.has(`${r}-${c}`) ? "error" : ""}`}
                maxLength={1}
              />
            ))
          )}
        </div>

        <div className="actions">
          <button className="btn primary" onClick={validate}>Validate</button>
          <button className="btn ghost" onClick={clear}>Clear</button>
        </div>

        {message && <div className="message">{message}</div>}
      </div>
    </div>
  );
}