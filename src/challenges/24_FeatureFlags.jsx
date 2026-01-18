import React from "react";

const flags = { beta: true };

export default function FeatureFlags() {
  return flags.beta ? <h3>Beta Feature</h3> : null;
}
