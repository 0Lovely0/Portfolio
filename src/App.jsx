
import styles from "./App.module.css";
import navbar from "./components/navbar";
import hero from "./components/hero";
import about from "./components/about"
import experience from "./components/experience";
import project from "./components/projects";
import contact from "./components/contact";
function App() {
  return(
    <div className={styles.App}>
      <navbar></navbar>
      <hero></hero>
      <about></about>
      <experience></experience>
      <project></project>
      <contact></contact>
      </div>
  )
}

export default App
