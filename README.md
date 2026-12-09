## Ex04 Simple Calculator - React Project
## Date:14-03-2026
## Name : Mohanaprabha S
## Reg No : 212224040197

## AIM
To  develop a Simple Calculator using React.js with clean and responsive design, ensuring a smooth user experience across different screen sizes.

## ALGORITHM
### STEP 1
Create a React App.

### STEP 2
Open a terminal and run:
  <ul><li>npx create-react-app simple-calculator</li>
  <li>cd simple-calculator</li>
  <li>npm start</li></ul>

### STEP 3
Inside the src/ folder, create a new file Calculator.js and define the basic structure.

### STEP 4
Plan the UI: Display screen, number buttons (0-9), operators (+, -, *, /), clear (C), and equal (=).

### STEP 5
Create a new file Calculator.css in src/ and add the styling.

### STEP 6
Open src/App.js and modify it.

### STEP 7
Start the development server.
  npm start

### STEP 8
Open http://localhost:3000/ in the browser.

### STEP 9
Test the calculator by entering numbers and operations.

### STEP 10
Fix styling issues and refine content placement.

### STEP 11
Deploy the website.

### STEP 12
Upload to GitHub Pages for free hosting.

## PROGRAM
App.css

```

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: Arial, sans-serif;
  background: #f1eafa;
}

.container {
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
}

.main {
  text-align: center;
}

h1 {
  color: #76558f;
  font-size: 32px;
  margin-bottom: 8px;
}

.subtitle {
  color: #8e75a2;
  font-size: 15px;
  margin-bottom: 22px;
}

.calculator {
  width: 330px;
  padding: 25px;
  background: white;
  border-radius: 18px;
  box-shadow: 0 5px 20px rgba(100, 70, 130, 0.15);
}

.display {
  background: #f4edfa;
  color: #604777;
  padding: 20px 12px;
  text-align: right;
  font-size: 30px;
  border-radius: 10px;
  margin-bottom: 15px;
  min-height: 65px;
  overflow-wrap: anywhere;
}

.buttons {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 10px;
}

button {
  height: 50px;
  border: none;
  border-radius: 9px;
  background: #eee5f6;
  color: #604777;
  font-size: 20px;
  cursor: pointer;
}

button:hover {
  background: #dfcdeb;
}

button.operator {
  background: #9572b0;
  color: white;
}

button.operator:hover {
  background: #76558f;
}

.equal {
  width: 100%;
  margin-top: 10px;
  background: #9572b0;
  color: white;
}

.equal:hover {
  background: #76558f;
}
```

App.jsx
```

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
```


## OUTPUT
![alt text](mycalculi/5.png)

## RESULT
The program for developing a simple calculator in React.js is executed successfully.