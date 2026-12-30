import SectionTitle from "./SectionTitle.jsx";
import Reveal from "./Reveal.jsx";

// مهارات كسحابة كلمات بأحجام مختلفة
const skills = [
  { name: "React.js", size: "xl" },
  { name: "JavaScript", size: "lg" },
  { name: "Kotlin", size: "lg" },
  { name: "CSS3", size: "md" },
  { name: "HTML5", size: "md" },
  { name: "Jetpack Compose", size: "md" },
  { name: "Node.js", size: "sm" },
  { name: "Express", size: "sm" },
  { name: "SQL", size: "sm" },
  { name: "REST APIs", size: "md" },
  { name: "Git", size: "sm" },
  { name: "GitHub", size: "md" },
  { name: "Responsive Design", size: "lg" },
  { name: "Android Studio", size: "sm" },
];

export default function Skills() {
  return (
    <section id="skills" className="section">
      <SectionTitle title="My toolbox" subtitle="03 — Skills" />
      <Reveal>
        <div className="skill-cloud">
          {skills.map((skill) => (
            <span key={skill.name} className={`cloud-pill ${skill.size}`}>
              {skill.name}
            </span>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
