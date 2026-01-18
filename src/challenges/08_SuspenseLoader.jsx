import React, { useState } from "react";

const cache = {};

function fetchData(key) {
  if (!cache[key]) {
    let status = "pending";
    let result;
    const promise = new Promise((res) =>
      setTimeout(() => {
        status = "success";
        result = "Loaded Data";
        res();
      }, 1000)
    );

    cache[key] = {
      read() {
        if (status === "pending") throw promise;
        return result;
      },
    };
  }
  return cache[key];
}

function Data() {
  const data = fetchData("data").read();
  return <h3>{data}</h3>;
}

export default function SuspenseLoader() {
  const [, force] = useState(0);

  try {
    return <Data />;
  } catch (promise) {
    promise.then(() => force((n) => n + 1));
    return <p>Loading...</p>;
  }
}
