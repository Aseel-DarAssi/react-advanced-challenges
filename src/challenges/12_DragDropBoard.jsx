import React, { useState } from "react";

export default function DragDropBoard() {
  const [items, setItems] = useState(["A", "B", "C"]);
  const [drag, setDrag] = useState(null);

  const drop = (i) => {
    const arr = [...items];
    const [moved] = arr.splice(drag, 1);
    arr.splice(i, 0, moved);
    setItems(arr);
  };

  return (
    <div>
      {items.map((x, i) => (
        <div
          key={x}
          draggable
          onDragStart={() => setDrag(i)}
          onDragOver={(e) => e.preventDefault()}
          onDrop={() => drop(i)}
        >
          {x}
        </div>
      ))}
    </div>
  );
}
