//useEffect(() => UseEffect: A React hook that tells React to run specific code when a component
//  (1) mounts, (2) re-renders, or (3) the state of a value changes
//useEffect(function, dependencies) => function: The code to run when the component mounts, re-renders, or the state of a value changes


import React, { useState, useEffect } from "react";

function UseEffect() {
  const [count, setCount] = useState(0);
  const [color, setColor] = useState('red');
  const changeColor = () => {
    setColor(color === 'red' ? 'blue' : 'red');
  }

  useEffect(() => {
    document.title = `Count: ${count}, Color: ${color}`;
  }, [count, color]);

  return (
    <div>
      <h1 style={{ color: color }}>Count: {count}</h1>
      <button onClick={() => setCount(count + 1)}>Increment</button>
      <button onClick={() => setCount(count - 1)}>Decrement</button>
      <button onClick={changeColor}>Change Color</button>
      <div style={{ width: '100px', height: '100px', backgroundColor: color }} />
    </div>
  );
};

export default UseEffect;
