// شريط مهارات متحرك
const items = ["React.js", "JavaScript", "Kotlin", "Jetpack Compose", "Node.js", "REST APIs", "SQL", "Git & GitHub"];

export default function Marquee() {
  const repeated = [...items, ...items];
  return (
    <section className="marquee" aria-label="Skills">
      <div className="marquee-row">
        {repeated.map((item, index) => (
          <span key={index}>{item} <b>✦</b></span>
        ))}
      </div>
    </section>
  );
}
