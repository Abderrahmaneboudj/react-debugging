import React, { useState } from "react";
import Counter from "./components/Counter";
import Display from "./components/Display";

export default function App() {
  const [items] = useState(["one", "two", "three"]);
  const [count, setCount] = useState(0);

  return (
    <div style={{ padding: 20 }}>
      <h1>React Debugging - Fixed App </h1>

      {/* Counter now receives count and setCount from App */}
      <Counter count={count} setCount={setCount} />

      {/* Display shows the same lifted count */}
      <Display value={count} />

      {/* Reset directly sets the lifted state back to 0 */}
      <button onClick={() => setCount(0)}>Reset (works)</button>

      <ul>
        {items.map((it) => (
          <li key={it}>{it}</li>
        ))}
      </ul>
    </div>
  );
}
