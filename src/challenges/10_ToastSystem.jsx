import React, { createContext, useContext, useState } from "react";
import { createPortal } from "react-dom";

const ToastContext = createContext();

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const show = (msg) => {
    const id = Date.now();
    setToasts((t) => [...t, { id, msg }]);
    setTimeout(() => {
      setToasts((t) => t.filter((x) => x.id !== id));
    }, 2000);
  };

  return (
    <ToastContext.Provider value={show}>
      {children}
      {createPortal(
        <div>
          {toasts.map((t) => (
            <div key={t.id}>{t.msg}</div>
          ))}
        </div>,
        document.body
      )}
    </ToastContext.Provider>
  );
}

export default function ToastSystem() {
  const show = useContext(ToastContext);
  return <button onClick={() => show("Saved!")}>Show Toast</button>;
}
