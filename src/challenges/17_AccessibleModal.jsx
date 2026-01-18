import React, { useEffect } from "react";

export default function AccessibleModal() {
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => (document.body.style.overflow = "auto");
  }, []);

  return (
    <div role="dialog" aria-modal="true">
      <h3>Modal</h3>
    </div>
  );
}
