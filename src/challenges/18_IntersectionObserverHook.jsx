import React, { useEffect, useRef, useState } from "react";

export default function IntersectionObserverHook() {
  const ref = useRef();
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) setSeen(true);
    });
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return <div ref={ref}>{seen ? "Visible" : "Scroll"}</div>;
}
