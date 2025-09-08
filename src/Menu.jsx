import React from "react";
import "./index.css";

function Menu({ setPage }) {
  return (
    <nav className="menu">
      <ul>
        <li onClick={() => setPage("home")}>Home</li>
        <li onClick={() => setPage("catalog")}>Catalog</li>
        <li onClick={() => setPage("about")}>About</li>
      </ul>
    </nav>
  );
}

export default Menu;
