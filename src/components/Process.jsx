import SectionTitle from "./SectionTitle.jsx";

// خطوات الشغل من الفكرة للتسليم
const steps = [
  { title: "Understand", text: "I start by understanding the idea, the users, and what success looks like." },
  { title: "Design", text: "Simple layouts, comfortable colours, and a clear visual hierarchy." },
  { title: "Build", text: "Small, clean React components that are easy to read and maintain." },
  { title: "Ship", text: "Test, polish, and publish — with a live link anyone can open." },
];

export default function Process() {
  return (
    <section className="section">
      <SectionTitle title="How I work" subtitle="04 — Process" />
      <div className="process-rows">
        {steps.map((step, index) => (
          <article key={step.title}>
            <span>{String(index + 1).padStart(2, "0")}</span>
            <h3>{step.title}</h3>
            <p>{step.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
