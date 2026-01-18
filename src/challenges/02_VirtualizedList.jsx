import React, { useState } from "react";

const ITEM_HEIGHT = 30;
const VIEWPORT_HEIGHT = 300;
const TOTAL_ITEMS = 10000;

export default function VirtualizedList() {
  const [scrollTop, setScrollTop] = useState(0);

  const startIndex = Math.floor(scrollTop / ITEM_HEIGHT);
  const visibleCount = Math.ceil(VIEWPORT_HEIGHT / ITEM_HEIGHT);
  const endIndex = startIndex + visibleCount + 5;

  const items = [];
  for (let i = startIndex; i < Math.min(endIndex, TOTAL_ITEMS); i++) {
    items.push(
      <div
        key={i}
        style={{ height: ITEM_HEIGHT, borderBottom: "1px solid #ddd" }}
      >
        Item #{i}
      </div>
    );
  }

  return (
    <div
      style={{ height: VIEWPORT_HEIGHT, overflow: "auto" }}
      onScroll={(e) => setScrollTop(e.currentTarget.scrollTop)}
    >
      <div style={{ height: TOTAL_ITEMS * ITEM_HEIGHT, position: "relative" }}>
        <div style={{ transform: `translateY(${startIndex * ITEM_HEIGHT}px)` }}>
          {items}
        </div>
      </div>
    </div>
  );
}
