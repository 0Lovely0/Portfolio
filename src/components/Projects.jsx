import styles from "./project.module.css"; 
import projectsData from "./Data/projects.json"; 
import ProjectsCard from "./ProjectsCard"; 

const Projects = () => { 
  return (
    <section className={styles.container} id="projects">
      <h2 className={styles.title}>Projects</h2>

      <div className={styles.projects}>
        {projectsData.map((project, id) => {
          return <ProjectsCard key={id} project={project} />;
        })}
      </div>
    </section>
  );
};

export default Projects;