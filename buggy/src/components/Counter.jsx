import React, { useState, useEffect } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    // update document title when count changes — but missing dependency array or incorrect dependencies can cause trouble
    document.title = `Count: ${count}`;
  }); // BUG: missing dependency array causes effect to run every render

  function increment() {
    // Direct mutation of state-ish variable — BUG
    // This is intentionally wrong: using ++ on the variable instead of setCount(prev => prev + 1)
    const next = count;
    next++;
    setCount(next);
  }

  return (
    <div style={{ marginTop: 20 }}>
      <h2>Counter</h2>
      <div>Count (state): {count}</div>
      <button onClick={increment}>Increment</button>
    </div>
  );
}
