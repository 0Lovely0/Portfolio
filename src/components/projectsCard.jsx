import React from "react";
import getImageUrl from "../utils";
import styles from "./projectsCards.module.css"; // Ensure this matches your filename exactly

const ProjectCard = ({ project: { title, imageSrc, description, skills, demo, source } }) => {
  return (
    <div className={styles.container}>
      <img 
        src={getImageUrl(imageSrc)} 
        alt={`image of ${title}`} 
        className={styles.image} 
      />
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.description}>{description}</p>
      
      <ul className={styles.skills}>
        {skills.map((skill, id) => (
          /* FIXED: Changed {} to () to ensure the <li> is actually returned */
          <li key={id} className={styles.skill}>
            {skill}
          </li>
        ))}
      </ul>

      <div className={styles.links}>
        <a href={demo} className={styles.link}>Demo</a>
        <a href={source} className={styles.link}>Source</a>
      </div>
    </div>
  );
};

export default ProjectCard;