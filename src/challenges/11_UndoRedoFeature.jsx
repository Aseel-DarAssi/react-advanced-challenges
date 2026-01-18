import React, { useState } from "react";

export default function UndoRedoFeature() {
  const [history, setHistory] = useState([0]);
  const [index, setIndex] = useState(0);

  const update = (v) => {
    const newHistory = history.slice(0, index + 1).concat(v);
    setHistory(newHistory);
    setIndex(index + 1);
  };

  return (
    <div>
      <p>{history[index]}</p>
      <button onClick={() => index > 0 && setIndex(index - 1)}>Undo</button>
      <button onClick={() => index < history.length - 1 && setIndex(index + 1)}>
        Redo
      </button>
      <button onClick={() => update(history[index] + 1)}>+</button>
    </div>
  );
}
