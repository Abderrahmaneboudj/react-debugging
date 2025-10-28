import React, { useEffect } from "react";

export default function Counter({ count, setCount }) {
  useEffect(() => {
    document.title = `Count: ${count}`;
  }, [count]);

  function increment() {
    setCount((c) => c + 1);
  }

  return (
    <div style={{ marginTop: 20 }}>
      <h2>Counter</h2>
      <div>Count (state): {count}</div>
      <button onClick={increment}>Increment</button>
    </div>
  );
}
