import styles from "./contact.module.css";
import getImageUrl from "../utils";
export const Contact = () => {
  return (
    <footer id="Contact" className={styles.container}>
      <div className={styles.text}>
        <h2>Contact</h2>
        <p>Feel free to reach out!</p>
      </div>
      <ul className={styles.links}>
        <li className={styles.link}>
          <img src={getImageUrl("contact/emailIcon.png")} alt="Email icon" />
          <a href="mailto:ulovely0870@gmail.com">ulovely0870@gmail.com</a>
        </li>
        <li className={styles.link}>
          <img
            src={getImageUrl("contact/linkedinIcon.png")}
            alt="LinkedIn icon"
          />
          <a
            href="https://www.linkedin.com/in/lovely-sharma-a8b557321"
            target="_blank"
            rel="noopener noreferrer"
          >
            linkedin.com/Lovely sharma
          </a>
        </li>
        <li className={styles.link}>
          <img src={getImageUrl("contact/githubIcon.png")} alt="Github icon" />
          <a href="https://github.com/repos?q=owner%3A%40me">
            github.com/0Lovely0
          </a>
        </li>
      </ul>
    </footer>
  );
};
export default Contact;
