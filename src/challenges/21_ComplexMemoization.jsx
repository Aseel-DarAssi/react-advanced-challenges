import React, { useMemo, useState } from "react";

export default function ComplexMemoization() {
  const [n, setN] = useState(1);

  const result = useMemo(() => {
    let r = 0;
    for (let i = 0; i < 1e7; i++) r += n;
    return r;
  }, [n]);

  return <button onClick={() => setN(n + 1)}>{result}</button>;
}
