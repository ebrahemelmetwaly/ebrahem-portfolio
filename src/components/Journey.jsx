import SectionTitle from "./SectionTitle.jsx";

// خط زمني لرحلة التعلم والشغل
const steps = [
  {
    title: "Computer Science at MET",
    text: "Studying Computer Science at Misr Higher Institute for Commerce and Computers in Mansoura, building strong fundamentals in programming and databases.",
  },
  {
    title: "Frontend training at NTI",
    text: "Training as a Frontend Developer at the National Telecommunication Institute, specializing in React.js and modern JavaScript.",
  },
  {
    title: "Building real products",
    text: "Shipped FitGym, a complete Android gym app, and a full-stack Library Management website with authentication and a database.",
  },
  {
    title: "Contributing to open source",
    text: "Working on the Hyperledger Solang compiler: investigating issues, writing tests, and collaborating through pull requests.",
  },
];

export default function Journey() {
  return (
    <section id="about" className="section">
      <SectionTitle title="My journey so far" subtitle="02 — Journey" />
      <div className="stack-cards">
        {steps.map((step, index) => (
          <article key={step.title}>
            <span className="stack-number">{String(index + 1).padStart(2, "0")}</span>
            <div>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
