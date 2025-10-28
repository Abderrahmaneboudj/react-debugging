import React from "react";
import Counter from "./components/Counter";
import Display from "./components/Display";

export default function App() {
  const items = ["one", "two", "three"];

  // A local variable (not state) used for reset logic — BUG
  let resetValue = 0;

  return (
    <div style={{ padding: 20 }}>
      <h1>React Debugging - Buggy App</h1>

      <Counter />

      {/* Passing "val" instead of the expected "value" prop — BUG */}
      <Display val={42} />

      <button
        onClick={() => {
          resetValue = 0;
        }}
      >
        Reset (broken)
      </button>

      <ul>
        {items.map((it) => (
          // missing key prop — BUG
          <li>{it}</li>
        ))}
      </ul>
    </div>
  );
}
