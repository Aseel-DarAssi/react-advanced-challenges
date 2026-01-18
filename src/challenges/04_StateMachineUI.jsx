import React, { useState } from "react";

export default function StateMachineUI() {
  const [status, setStatus] = useState("idle");

  const login = () => {
    setStatus("loading");
    setTimeout(() => {
      Math.random() > 0.5 ? setStatus("success") : setStatus("error");
    }, 1000);
  };

  let content;
  switch (status) {
    case "idle":
      content = <button onClick={login}>Login</button>;
      break;
    case "loading":
      content = <p>Loading...</p>;
      break;
    case "success":
      content = <p>Welcome!</p>;
      break;
    case "error":
      content = (
        <>
          <p>Login failed</p>
          <button onClick={() => setStatus("idle")}>Retry</button>
        </>
      );
      break;
    default:
      content = null;
  }

  return <div>{content}</div>;
}
