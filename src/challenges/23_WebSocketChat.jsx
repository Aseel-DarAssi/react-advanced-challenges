import React, { useEffect, useState } from "react";

export default function WebSocketChat() {
  const [msg, setMsg] = useState([]);

  useEffect(() => {
    const ws = new WebSocket("wss://echo.websocket.org");
    ws.onmessage = (e) => setMsg((m) => [...m, e.data]);
    ws.onopen = () => ws.send("Hello");
    return () => ws.close();
  }, []);

  return msg.map((m, i) => <div key={i}>{m}</div>);
}
