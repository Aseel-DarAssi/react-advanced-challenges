import React, { Profiler } from "react";

export default function PerformanceProfiling() {
  const onRender = (...args) => console.log(args);

  return (
    <Profiler id="App" onRender={onRender}>
      <h3>Profile Me</h3>
    </Profiler>
  );
}
