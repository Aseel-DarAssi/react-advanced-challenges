import React, { useSyncExternalStore } from "react";

const store = {
  state: 0,
  listeners: [],
  subscribe(fn) {
    this.listeners.push(fn);
    return () => this.listeners = this.listeners.filter(l => l !== fn);
  },
  set(v) {
    this.state = v;
    this.listeners.forEach(l => l());
  }
};

export default function ReduxLikeStore() {
  const state = useSyncExternalStore(
    (cb) => store.subscribe(cb),
    () => store.state
  );

  return <button onClick={() => store.set(state + 1)}>{state}</button>;
}
