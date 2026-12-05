import Hero from "./components/hero/hero";
import NavBar from "./components/navbar/navbar";
import "./App.css";
import Technologies from "./components/technologies/technologies";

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
        <Technologies />
      </main>
    </>
  );
}

export default App;
