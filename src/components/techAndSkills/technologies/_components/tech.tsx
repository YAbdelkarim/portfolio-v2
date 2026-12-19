export default function Tech({
  name,
  rating,
  logo,
}: {
  name: string;
  rating: number;
  logo: string;
}) {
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
