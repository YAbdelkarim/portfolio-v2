import "./timeline.css";
import TimelineItem from "./_components/timeline-item";

export default function Timeline() {
  const experience = [
    {
      date: "Sep 2021",
      title: "Backend Developer Intern",
      location: "EFG Hermes",
      description:
        "Architected a modular Employee-Department RESTful API adhering to SOLID principles, and deployed scalable microservices with containerization and asynchronous message queuing.",
    },
    {
      date: "Sep 2022 & Feb 2023",
      title: "Machine Learning Engineer Intern",
      location: "EFG Hermes",
      description:
        "Developed a predictive time-series forecasting model to project corporate sales trends, backed by rigorous exploratory data analysis and visualizations.",
    },
    {
      date: "Sep 2023 - Current",
      title: "Teaching Assistant",
      location: "AAST",
      description:
        "Delivered practical labs and recitations for core CS courses, guiding 100+ students per semester through code reviews and debugging",
    },
    {
      date: "Apr 2024 - Jul 2024",
      title: "Backend Developer",
      location: "STORKTechnology",
      description: "Developed a University Portal website.",
    },
    {
      date: "Feb 2026 - Jun 2026",
      title: "RPA & .NET Engineer Intern",
      location: "EFG Hermes",
      description:
        "Engineered robust Web APIs and optimized data retrieval pipelines, while building an in-house automation tool.",
    },
    {
      date: "Mar 2026 - Sep 2026",
      title: "Frontend Developer",
      location: "Manzel.AI",
      description:
        "Architecting the frontend for a high-performance property finder web platform and companion.",
    },
  ];
  return (
    <section id="timeline">
      <img className="star star-1" aria-hidden />
      <img className="star star-2" aria-hidden />
      <img className="star star-3" aria-hidden />
      <img className="timeline-cloud timeline-cloud-1" aria-hidden />
      <img className="timeline-cloud timeline-cloud-2" aria-hidden />
      <img className="timeline-cloud timeline-cloud-3" aria-hidden />
      <img className="timeline-cloud timeline-cloud-4" aria-hidden />
      <img className="turtle-wings" aria-hidden />
      <h2 className="section-title">Timeline</h2>
      <div className="timeline-content">
        <div className="timeline-item-content">
          <div className="timeline-line-left">
            <div className="timeline-line"></div>
          </div>
        </div>
        {experience.map((item, index) => (
          <TimelineItem
            key={item.date + item.title}
            date={item.date}
            title={item.title}
            location={item.location}
            description={item.description}
            index={index}
          />
        ))}
      </div>
    </section>
  );
}
