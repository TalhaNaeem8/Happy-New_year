export default function Background() {
  const stars = Array.from({ length: 45 }, (_, i) => i);
  const petals = Array.from({ length: 16 }, (_, i) => i);

  return (
    <div className="background" aria-hidden="true">
      {stars.map((star) => (
        <span
          key={`star-${star}`}
          className="star"
          style={{
            left: `${(star * 37) % 100}%`,
            top: `${(star * 53) % 100}%`,
            animationDelay: `${(star % 9) * 0.35}s`,
          }}
        />
      ))}
      {petals.map((petal) => (
        <span
          key={`petal-${petal}`}
          className="petal"
          style={{
            left: `${(petal * 61) % 100}%`,
            animationDelay: `${petal * 0.9}s`,
            animationDuration: `${9 + (petal % 5)}s`,
          }}
        />
      ))}
      <div className="moon" />
    </div>
  );
}
