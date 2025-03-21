import styles from "./Project.module.css";
import projects from "./Data/projects.json";
import ProjectCards from "./projectsCard";
const Project = () =>{
return <>
  <section className={styles.container} id="projects">

    <h2 className={styles.title}>Projects</h2>
    <div className={styles.projects}>
{projects.map((project, id)=>{
  return <>
    <ProjectCards key={id} project ={project}></ProjectCards>
  </>
})}
    </div>
  </section>
</>
}
export default Project;