import React from "react";

class Boundary extends React.Component {
  state = { error: false };
  static getDerivedStateFromError() {
    return { error: true };
  }
  render() {
    return this.state.error ? <h3>Error</h3> : this.props.children;
  }
}

export default function ErrorBoundary() {
  return (
    <Boundary>
      {JSON.parse("x")}
    </Boundary>
  );
}
