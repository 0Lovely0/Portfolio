import styles from "./navbar.module.css";
import { useState } from "react";
import  getImageUrl  from "../utils";
const navbar = ()=>{
  const [menuOpen, setMenuopen] =  useState(false);
return(
  <>
 <nav className={styles.navbar}>
  <a className={styles.title} href="/">Portfolio</a>
  <div className={styles.menu}>
  <img className={styles.menubtn} src= {
    menuOpen ? getImageUrl("nav/closeIcon.png") : getImageUrl("nav/menuIcon.png")
  } alt="Menu Button"
    onClick={()=>setMenuopen(!menuOpen)}
  />
    <ul className={`${styles.menuItems} ${ menuOpen && styles.Menuopen}`}
    onClick={()=>setMenuopen(false)}
    >
      <li>
        <a href="#About">About</a>
      </li>
      <li>
        <a href="#experience">Experience</a>
      </li>
      <li>
        <a href="#projects">Projects</a>
      </li>
      <li>
        <a href="#Contact">Contact-Me</a>
      </li>
    </ul>
  </div>
 </nav>
  </>
)
}
export default navbar;