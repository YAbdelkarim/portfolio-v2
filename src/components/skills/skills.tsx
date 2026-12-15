import "./skills.css";
export default function Skills() {
  const frontEnd = ["HTML", "CSS", "JavaScript", "TypeScript", "React", "NextJS", "Angular"];
  const backEnd = [
    "C#",
    "SQL",
    ".NET",
    "REST",
    "PHP",
    "Docker",
    "SOLID Principles",
    "Design Patterns",
  ];
  const machineLearning = [
    "Python",
    "EDA",
    "Data Visualization",
    "Timeseries Forecasting",
    "Deep Learning",
  ];
  return (
    <div id="skills-section">
      <h2 className="section-title">Skills</h2>
      <div className="skill front-end">
        <span className="skill-title fe">Frontend Development</span>
        <div className="skills fe">
          {frontEnd.map((skill) => (
            <div key={skill} className="skills-item">
              <img className="coin" />
              <span className="subj">{skill}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="skill back-end">
        <span className="skill-title be">Backend Development</span>
        <div className="skills be">
          {backEnd.map((skill) => (
            <div key={skill} className="skills-item">
              <img className="coin" />
              <span className="subj">{skill}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="skill machine-learning">
        <span className="skill-title ml">Machine Learning</span>
        <div className="skills ml">
          {machineLearning.map((skill) => (
            <div key={skill} className="skills-item">
              <img className="coin" />
              <span className="subj">{skill}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
