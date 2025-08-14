import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => (
  <nav style={styles.nav}>
    <h2 style={styles.logo}>🍽 Meal Explorer</h2>
    <div style={styles.links}>
      <Link to="/" style={styles.link}>Home</Link>
      <Link to="/meals" style={styles.link}>All Meals</Link>
    </div>
  </nav>
);

const styles = {
  nav: {
    background: "linear-gradient(to right, #ff9a9e, #fad0c4)",
    padding: "1rem 2rem",
    color: "white",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    boxShadow: "0 3px 8px rgba(0, 0, 0, 0.15)",
    position: "sticky",
    top: 0,
    zIndex: 999,
  },
  logo: {
    margin: 0,
    fontSize: "1.7rem",
    fontWeight: "bold",
    color: "#fff",
  },
  links: {
    display: "flex",
    gap: "2rem",
  },
  link: {
    color: "#fff",
    textDecoration: "none",
    fontSize: "1.1rem",
    fontWeight: "500",
    transition: "color 0.3s ease",
  },
};

// Add hover style using JavaScript since inline styles don't support :hover
document.addEventListener("DOMContentLoaded", () => {
  const style = document.createElement("style");
  style.innerHTML = `
    nav a:hover {
      color: #fff4f4;
      text-decoration: underline;
    }
  `;
  document.head.appendChild(style);
});

export default Navbar;
