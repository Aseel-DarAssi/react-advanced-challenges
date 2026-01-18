import React, { useState } from "react";

const cache = {};

export default function QueryCache() {
  const [data, setData] = useState(null);

  const fetch = () => {
    if (cache.x) return setData(cache.x);
    const res = "Fetched";
    cache.x = res;
    setData(res);
  };

  return <button onClick={fetch}>{data || "Load"}</button>;
}
