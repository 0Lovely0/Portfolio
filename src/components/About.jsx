import getImageUrl from "../utils";
import styles from "./about.module.css";
const About = () => {
  return (
    <>
      <section className={styles.container} id="About">
        <h2 className={styles.title}>About</h2>
        <div className={styles.content}>
          <img
            src={getImageUrl("about/love.png")}
            alt="Me sitting with laptop"
            className={styles.aboutimg}
          />
          <ul className={styles.aboutitems}>
            <li className={styles.aboutitem}>
              <img src={getImageUrl("about/cursorIcon.png")} alt="Cursor img" />
              <div className={styles.aboutitemtext}>
                <h3>Frontend Developer</h3>
                <p>
                  Frontend Developer specializing in building dynamic and
                  responsive web applications using React, Next.js, and modern
                  UI libraries. Passionate about crafting seamless user
                  experiences with efficient, maintainable code.
                </p>
              </div>
            </li>

            <li className={styles.aboutitem}>
              <img src={getImageUrl("about/serverIcon.png")} alt="Server img" />
              <div className={styles.aboutitemtext}>
                <h3>Backend Developer</h3>
                <p>
                  Backend Developer specializing in building scalable and
                  efficient server-side applications using Node.js and Express.
                  Experienced in RESTful APIs, authentication, and database
                  management with MySql and MongoDB.
                </p>
              </div>
            </li>

            <li className={styles.aboutitem}>
              <img src={getImageUrl("about/uiIcon.png")} alt="Ui img" />
              <div className={styles.aboutitemtext}>
                <h3>UI Designer</h3>
                <p>
                  Creative UI Designer passionate about crafting intuitive and
                  visually appealing user interfaces. Skilled in modern design
                  tools like Figma and Adobe XD, with a focus on user-centered
                  design.
                </p>
              </div>
            </li>
          </ul>
        </div>
      </section>
    </>
  );
};
export default About;
