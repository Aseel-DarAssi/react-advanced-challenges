import React, { useEffect, useState } from "react";

export default function InfiniteScroll() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    const load = () => {
      setItems((i) => [...i, ...Array(10).fill(i.length)]);
    };
    load();
    window.addEventListener("scroll", load);
    return () => window.removeEventListener("scroll", load);
  }, []);

  return items.map((i, k) => <div key={k}>{k}</div>);
}
