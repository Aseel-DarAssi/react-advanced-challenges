import React, { useEffect, useState } from "react";

const routes = {
  "/": () => <h3>Home</h3>,
  "/about": () => <h3>About</h3>,
  "/profile": () => <h3>Profile</h3>,
};

function Link({ to, children }) {
  const handleClick = (e) => {
    e.preventDefault();
    window.history.pushState({}, "", to);
    window.dispatchEvent(new PopStateEvent("popstate"));
  };

  return (
    <a href={to} onClick={handleClick} style={{ marginRight: 12 }}>
      {children}
    </a>
  );
}

export default function MiniRouter() {
  const [path, setPath] = useState(window.location.pathname);

  useEffect(() => {
    const onPopState = () => setPath(window.location.pathname);
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const RouteComponent = routes[path] || (() => <h3>Not Found</h3>);

  return (
    <div>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/profile">Profile</Link>
      </nav>
      <hr />
      <RouteComponent />
    </div>
  );
}
