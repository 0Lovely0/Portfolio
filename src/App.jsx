import styles from "./App.module.css";
// 1. Capitalize the import names
import Navbar from "./components/navbar";
import Hero from "./components/hero";
import About from "./components/about";
import Experience from "./components/experience";
import Project from "./components/project"; // Note: ensure this matches your filename (project vs projects)
import Contact from "./components/contact";

function App() {
  return (
    <div className={styles.App}>
      {/* 2. Use Capital Letters for the tags */}
      <Navbar />
      <Hero />
      <About />
      <Experience />
      <Project />
      <Contact />
    </div>
  );
}

export default App;