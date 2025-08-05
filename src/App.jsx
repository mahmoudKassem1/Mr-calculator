import React, { useState } from 'react';
import './App.css';
import { evaluate } from 'mathjs';

const App = () => {
  const [input, setInput] = useState("");

  const handleClick = (value) => {
    setInput((prev) => prev + value);
  };

  const clear = () => {
    setInput("");
  };

  const calculate = () => {
    try {
      const result = evaluate(input.replace('^', '**'));
      setInput(result.toString());
    } catch {
      setInput("Error");
    }
  };

  return (
    <div className="app">
      <div className="galaxy-background"></div>
      <div className="calculator">
        <div className="header">
          <h1>Mr: Calculator</h1>
          <p>Unleash the power of math in style</p>
        </div>
        <input className="screen" type="text" value={input} readOnly />
        <div className="btns">
          {[
            '7', '8', '9', '/',
            '4', '5', '6', '*',
            '1', '2', '3', '-',
            '0', '.', '(', ')',
            'sqrt(', '^', '%', '+'
          ].map((btn) => (
            <button key={btn} onClick={() => handleClick(btn)}>{btn}</button>
          ))}
          <button className="clear" onClick={clear}>C</button>
          <button className="equals" onClick={calculate}>=</button>
        </div>
      </div>
    </div>
  );
};

export default App;
