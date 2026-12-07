import Hero from "./components/hero/hero";
import NavBar from "./components/navbar/navbar";
import "./App.css";
import Technologies from "./components/technologies/technologies";
import Skills from "./components/skills/skills";
import Timeline from "./components/timeline/timeline";

function App() {
  return (
    <>
      <header>
        <NavBar />
      </header>
      <main>
        <Hero />
        <div className="seperator" />
        <div className="seperator" />
        <section id="technologies">
          <Technologies />
          <Skills />
        </section>
        <div className="seperator" />
        <div className="seperator" />
        <Timeline />
      </main>
    </>
  );
}

export default App;
