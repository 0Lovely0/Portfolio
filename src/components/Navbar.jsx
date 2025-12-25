import React, { useState } from "react";
import styles from "./navbar.module.css";
import getImageUrl from "../utils";

const Navbar = () => { // Capitalized
  const [menuOpen, setMenuOpen] = useState(false); // Capitalized 'O'

  return (
    <nav className={styles.navbar}>
      <a className={styles.title} href="/">Portfolio</a>
      <div className={styles.menu}>
        <img 
          className={styles.menubtn} 
          src={menuOpen ? getImageUrl("nav/closeIcon.png") : getImageUrl("nav/menuIcon.png")} 
          alt="Menu Button"
          onClick={() => setMenuOpen(!menuOpen)} // Fixed variable name
        />
        <ul 
          className={`${styles.menuItems} ${menuOpen ? styles.menuOpen : ""}`} // Fixed logic and naming
          onClick={() => setMenuOpen(false)}
        >
          <li><a href="#about">About</a></li>
          <li><a href="#experience">Experience</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact">Contact-Me</a></li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar; // Capitalized