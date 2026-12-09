
import React, { useState } from "react";
import "./App.css";

function App() {
  const [display, setDisplay] = useState("0");
  const [first, setFirst] = useState(null);
  const [operator, setOperator] = useState(null);
  const [fresh, setFresh] = useState(false);

  const handleClick = (value) => {
    if ("0123456789.".includes(value)) {
      if (value === "." && !fresh && display.includes(".")) return;
      setDisplay(fresh || display === "0" ? value : display + value);
      setFresh(false);
    } else if (value === "C") {
      setDisplay("0");
      setFirst(null);
      setOperator(null);
      setFresh(false);
    } else if (value === "=") {
      if (first !== null && operator) {
        const a = Number(first);
        const b = Number(display);
        let result;

        if (operator === "+") result = a + b;
        else if (operator === "-") result = a - b;
        else if (operator === "×") result = a * b;
        else result = b === 0 ? "Error" : a / b;

        setDisplay(String(result));
        setFirst(null);
        setOperator(null);
        setFresh(true);
      }
    } else {
      setFirst(display);
      setOperator(value);
      setFresh(true);
    }
  };

  const buttons = [
    "7", "8", "9", "÷",
    "4", "5", "6", "×",
    "1", "2", "3", "-",
    "C", "0", ".", "+"
  ];

  return (
    <div className="container">
      <div className="main">
        <h1>Simple Calculator</h1>
        <p className="subtitle">Calculate your numbers easily</p>

        <div className="calculator">
          <div className="display">{display}</div>

          <div className="buttons">
            {buttons.map((item) => (
              <button
                key={item}
                className={["÷", "×", "-", "+", "C"].includes(item) ? "operator" : ""}
                onClick={() => handleClick(item)}
              >
                {item}
              </button>
            ))}
          </div>

          <button className="equal" onClick={() => handleClick("=")}>
            =
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
