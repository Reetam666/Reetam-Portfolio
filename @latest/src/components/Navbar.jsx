import React from "react";
import { Link, useLocation } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const location = useLocation();
  const linkClass = (path) =>
    location.pathname === path ? "nav-link active" : "nav-link";

  return (
    <nav className="navbar">
      <div className="navbar-logo">MyPortfolio</div>
      <ul className="nav-links">
        <li><Link className={linkClass("/")} to="/">Home</Link></li>
        <li><Link className={linkClass("/about")} to="/about">About</Link></li>
        <li><Link className={linkClass("/projects")} to="/projects">Projects</Link></li>
        <li><Link className={linkClass("/contact")} to="/contact">Contact</Link></li>
      </ul>
    </nav>
  );
}

export default Navbar;
