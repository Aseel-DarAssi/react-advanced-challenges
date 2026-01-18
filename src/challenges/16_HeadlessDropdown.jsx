import React, { useState } from "react";

function useDropdown() {
  const [open, setOpen] = useState(false);
  return { open, toggle: () => setOpen(!open) };
}

export default function HeadlessDropdown() {
  const d = useDropdown();
  return (
    <div>
      <button onClick={d.toggle}>Toggle</button>
      {d.open && <ul><li>A</li><li>B</li></ul>}
    </div>
  );
}
