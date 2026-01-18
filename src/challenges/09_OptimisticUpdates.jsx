import React, { useState } from "react";

export default function OptimisticUpdates() {
  const [likes, setLikes] = useState(0);

  const like = async () => {
    setLikes((l) => l + 1);
    try {
      await new Promise((_, reject) =>
        setTimeout(() => reject(), 500)
      );
    } catch {
      setLikes((l) => l - 1);
    }
  };

  return <button onClick={like}>👍 {likes}</button>;
}
