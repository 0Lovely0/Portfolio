import React from "react";
import styles from "./Project.module.css"; // Ensure filename matches exactly
import projects from "./Data/projects.json"; 
import ProjectCard from "./projectsCard"; // Renamed variable to ProjectCard

const Project = () => { // Capitalized
  return (
    <section className={styles.container} id="projects">
      <h2 className={styles.title}>Projects</h2>

      <div className={styles.projects}>
        {projects.map((project, index) => (
          /* Capitalized the component tag below */
          <ProjectCard key={index} project={project} />
        ))}
      </div>
    </section>
  );
};

export default Project; // Capitalized