import React from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav style={{ background: "#eee" }}>
      <Link to="/" style={{ marginRight: 10 }}>
        Home
      </Link>
      <Link to="/about">About</Link>
    </nav>
  );
}
