import React, { lazy, Suspense } from "react";

const Heavy = lazy(() =>
  Promise.resolve({ default: () => <h3>Heavy Component</h3> })
);

export default function CodeSplitting() {
  return (
    <Suspense fallback={<p>Loading...</p>}>
      <Heavy />
    </Suspense>
  );
}
