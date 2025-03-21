import styles from "./Contact.module.css";
import getImageUrl from "../utils";
export const Contact = () => {
  return (
    <footer id="Contact" className={styles.container} >
      <div className={styles.text}>
        <h2>Contact</h2>
        <p>Feel free to reach out!</p>
      </div>
      <ul className={styles.links}>
        <li className={styles.link}>
          <img src={getImageUrl("contact/emailIcon.png")} alt="Email icon" />
          <a href="mailto:lovelypandit58@gmail.com">lovelypandit58@gmail.com</a>
        </li>
        <li className={styles.link}>
          <img
            src={getImageUrl("contact/linkedinIcon.png")}
            alt="LinkedIn icon"
          />
          <a href="https://www.linkedin.com/in/lovely-pandit-a8b557321/">linkedin.com/Lovely Pandit</a>
        </li>
        <li className={styles.link}>
          <img src={getImageUrl("contact/githubIcon.png")} alt="Github icon" />
          <a href="https://github.com/Lovelypandit0">github.com/Lovelypandit0</a>
        </li>
      </ul>
    </footer>
  );
};
export default Contact;