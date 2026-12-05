import Tech from "./_components/tech";
import "./technologies.css";

export default function Technologies() {
  const technologiesDetails = [
    { name: "HTML", rating: 5, logo: "html5" },
    { name: "CSS", rating: 5, logo: "css3" },
    { name: "JavaScript", rating: 5, logo: "js" },
    { name: "TypeScript", rating: 5, logo: "ts" },
    { name: "React", rating: 5, logo: "react" },
    { name: "Angular", rating: 5, logo: "angular" },
    { name: "NextJS", rating: 5, logo: "nextjs" },
    { name: "Python", rating: 5, logo: "python" },
    { name: "C#", rating: 5, logo: "csharp" },
    { name: "C++", rating: 5, logo: "cpp" },
    { name: "PostgreSQL", rating: 5, logo: "postgre" },
  ];
  return (
    <section id="technologies">
      <div className="tech-content">
        <h2 className="section-title">Technologies</h2>
        <div className="shadow1"></div>
        <div className="carousel">
          <div className="group">
            {technologiesDetails.map((tech) => (
              <Tech key={tech.name + "1"} name={tech.name} rating={tech.rating} logo={tech.logo} />
            ))}
          </div>
          <div aria-hidden className="group">
            {technologiesDetails.map((tech) => (
              <Tech key={tech.name + "2"} name={tech.name} rating={tech.rating} logo={tech.logo} />
            ))}
          </div>
        </div>
        <div className="shadow2"></div>
      </div>
    </section>
  );
}
