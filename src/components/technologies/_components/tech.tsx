export default function Tech({ name, rating, logo }) {
  return (
    <div>
      <p>{name}</p>
      <img src={`./images/logos/${logo}.png`} loading="lazy" />
      <div className="rating">
        {Array.from({ length: rating }, (_, k) => (
          <div className="rating" key={k}>
            ★
          </div>
        ))}
      </div>
    </div>
  );
}
