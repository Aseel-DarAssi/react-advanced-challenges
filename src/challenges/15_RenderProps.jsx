import React, { useState } from "react";

function Counter({ children }) {
  const [count, setCount] = useState(0);
  return children({ count, inc: () => setCount(count + 1) });
}

export default function RenderProps() {
  return (
    <Counter>
      {({ count, inc }) => (
        <button onClick={inc}>Count {count}</button>
      )}
    </Counter>
  );
}
