export default function TimelineItem({
  date,
  title,
  location,
  description,
  index,
}: {
  date: string;
  title: string;
  location: string;
  description: string;
  index: number;
}) {
  return (
    <>
      <div className="timeline-item-content">
        <img className="coin" />
        <span className={index % 2 == 0 ? `date` : `date every-other-date`}>{date}</span>
      </div>
      <div className="timeline-item-content">
        <div className="timeline-line-left">
          <div className="timeline-line"></div>
        </div>
        <div className={index % 2 == 0 ? `timeline-item` : `timeline-item every-other-item`}>
          <span className="timeline-item-title">{title}</span>
          <span className="timeline-item-location">{location}</span>
          <span className="timeline-item-description">{description}</span>
        </div>
      </div>
    </>
  );
}
