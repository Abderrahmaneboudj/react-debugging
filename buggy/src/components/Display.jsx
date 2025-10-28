import React from "react";

export default function Display(props) {
  // expects `value` prop but App passes `val`
  return (
    <div style={{ marginTop: 20 }}>
      <h2>Display</h2>
      <div>Value: {props.value}</div>
    </div>
  );
}
