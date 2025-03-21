
import styles from "./App.module.css";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About"
import Experience from "./components/Experience";
import Project from "./components/projects";
import Contact from "./components/Contact";
function App() {
  return(
    <div className={styles.App}>
      <Navbar></Navbar>
      <Hero></Hero>
      <About></About>
      <Experience></Experience>
      <Project></Project>
      <Contact></Contact>
      </div>
  )
}

export default App
