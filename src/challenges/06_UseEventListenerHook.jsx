import React, { useEffect, useRef, useState } from "react";

function useEventListener(event, handler, target = window) {
  const savedHandler = useRef(handler);

  useEffect(() => {
    savedHandler.current = handler;
  }, [handler]);

  useEffect(() => {
    if (!target?.addEventListener) return;
    const listener = (e) => savedHandler.current(e);
    target.addEventListener(event, listener);
    return () => target.removeEventListener(event, listener);
  }, [event, target]);
}

export default function UseEventListenerHook() {
  const [x, setX] = useState(0);

  useEventListener("mousemove", (e) => setX(e.clientX));

  return <h3>Mouse X: {x}</h3>;
}
