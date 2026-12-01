
import React, { useState } from "react";

function App() {

  const [count, setCount] = useState(0);

  const increment = () => {
    setCount(count + 1);
  };

  const decrement = () => {
    setCount(count - 1);
  };

  const reset = () => {
    setCount(0);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>

      <h1>Counter Application</h1>

      <h2>Count: {count}</h2>

      <button onClick={increment}>Increase +</button>

      <button onClick={decrement}>Decrease -</button>

      <button onClick={reset}>Reset</button>

    </div>
  );
}

export default App;
