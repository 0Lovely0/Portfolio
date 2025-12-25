import React from "react";
import getImageUrl from "../utils";
import styles from "./hero.module.css";

const Hero = () => { // Capitalized
  return (
    <section className={styles.container}>
      <div className={styles.content}>
        <h1 className={styles.title}>Hi I'M LOVELY</h1>
        <p className={styles.description}>
          I am a passionate MERN stack developer with hands-on experience in
          building dynamic and responsive web applications. I enjoy working on
          both frontend and backend, crafting seamless user experiences with
          React, Node.js, Express, MySql and MongoDB. Eager to learn and grow in
          the field of full-stack development.
        </p>
        <a href="mailto:ulovely0870@gmail.com" className={styles.contactbtn}>
          Contact Me
        </a>
      </div>
      <img
        className={styles.lovely}
        src={getImageUrl("hero/love.png")}
        alt="my image"
      />
      {/* Ensure these match your .module.css names (e.g., topBlur vs topblur) */}
      <div className={styles.topblur}></div>
      <div className={styles.bottomblur}></div>
    </section>
  );
};

export default Hero; // Capitalized