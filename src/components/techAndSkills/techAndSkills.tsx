import "./techAndSkills.css";
import Technologies from "./technologies/technologies";
import Skills from "./skills/skills";
export default function TechAndSkills() {
  return (
    <section id="technologies">
      <Technologies />
      <Skills />
      <img className="big-platform" aria-hidden />
      <img className="upper-platform" aria-hidden />
      <img className="thin-platform" aria-hidden />
      <img className="big-coin coin-1" aria-hidden />
      <img className="big-coin coin-2" aria-hidden />
      <img className="big-coin coin-3" aria-hidden />
      <img className="big-coin coin-4" aria-hidden />
      <img className="turtle" aria-hidden />
    </section>
  );
}
