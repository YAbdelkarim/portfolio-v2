import Hero from "./components/hero/hero";
import NavBar from "./components/navbar/navbar";
import "./App.css";
import Technologies from "./components/technologies/technologies";
import Skills from "./components/skills/skills";
import Timeline from "./components/timeline/timeline";
import Contact from "./components/contact/contact";
// import { useEffect, useState } from "react";

function App() {
  // const [isLoaded, setIsLoaded] = useState(() => document.readyState === "complete");
  //
  // useEffect(() => {
  //   if (isLoaded) return;
  //
  //   const handleLoad = () => setIsLoaded(true);
  //   window.addEventListener("load", handleLoad);
  //
  //   return () => window.removeEventListener("load", handleLoad);
  // }, [isLoaded]);
  //
  // if (!isLoaded) {
  //   return <div className="loader">Loading...</div>;
  // }
  return (
    <>
      <header>
        <NavBar />
      </header>
      <main>
        <Hero />
        <div className="seperator" />
        <section id="technologies">
          <Technologies />
          <Skills />
        </section>
        <div className="seperator" />
        <div className="seperator" />
        <Timeline />
        <div className="seperator" />
        <div className="seperator" />
        <footer>
          <Contact />
        </footer>
      </main>
    </>
  );
}

export default App;
