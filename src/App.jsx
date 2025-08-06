import React, { useState } from "react";
import "./Calculator.css";
const App = () => {
  const [input, setInput] = useState("");

  const handleClick = (value) => {
    setInput((prev) => prev + value);
  };

  const handleClear = () => {
    setInput("");
  };

  const handleCalculate = () => {
    try {
      const result = eval(input);
      setInput(result.toString());
    } catch {
      setInput("Error");
    }
  };

  return (
    <div className="main">
      <div className="calculator">
        <input
          type="text"
          value={input || "React_Calculator"}
          readOnly
          className="display"
        />
        <div className="buttons">
          {["7", "8", "9", "/",
            "4", "5", "6", "*",
            "1", "2", "3", "-",
            "0", ".", "=", "+"].map((btn) =>
            btn === "=" ? (
              <button key={btn} className="equals" onClick={handleCalculate}>
                {btn}
              </button>
            ) : (
              <button key={btn} onClick={() => handleClick(btn)}>
                {btn}
              </button>
            )
          )}
          <button className="clear" onClick={handleClear}>C</button>
        </div>
      </div>
    </div>
  );
};

export default App;
