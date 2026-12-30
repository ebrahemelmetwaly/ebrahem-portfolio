import { useState } from "react";
import {
  profile,
  aboutText,
  projects,
  services,
  skillGroups,
} from "./data/portfolioData.js";

// ستايل ثلجي زجاجي: خلفية سماوية فاتحة، عناصر زجاجية شفافة،
// صورة في المنتصف، بطاقة زجاجية، وحروف شبحية كبيرة خلف الصورة.

export default function App() {
  const [selected, setSelected] = useState(0);
  const [sent, setSent] = useState(false);
  const project = projects[selected];

  const next = () => setSelected((selected + 1) % projects.length);

  return (
    <main>
      {/* الواجهة الثلجية */}
      <section className="stage" id="home">
        <header className="header">
          <a className="brand" href="#home" aria-label="Ebrahem home">E.</a>
          <nav className="nav" aria-label="Primary navigation">
            <a className="active" href="#home">Home page</a>
            <a href="#projects">Projects</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </nav>
          <a className="join" href="#contact">
            <span className="join-icon">👤</span>
            <span>Hire me</span>
          </a>
        </header>

        <h1 className="headline">
          <span className="headline-line">Web experiences — reality</span>
          <span className="headline-line headline-line2">
            <svg className="chain" viewBox="0 0 151 48" aria-hidden="true">
              <path d="M9.97 17.35A26.19 20.63 13.08 0 1 59.2 30.27L46.52 28.84A15.96 13.18 13.08 0 0 20.2 21.31ZM50.03 39.63A26.19 20.63 13.08 0 1 0.8 26.71L13.48 28.14A15.96 13.18 13.08 0 0 39.8 35.67ZM55.47 17.35A26.19 20.63 13.08 0 1 104.7 30.27L92.02 28.84A15.96 13.18 13.08 0 0 65.7 21.31ZM95.53 39.63A26.19 20.63 13.08 0 1 46.3 26.71L58.98 28.14A15.96 13.18 13.08 0 0 85.3 35.67ZM100.97 17.35A26.19 20.63 13.08 0 1 150.2 30.27L137.52 28.84A15.96 13.18 13.08 0 0 111.2 21.31ZM141.03 39.63A26.19 20.63 13.08 0 1 91.8 26.71L104.48 28.14A15.96 13.18 13.08 0 0 130.8 35.67Z" />
            </svg>
            <span>merge with clean code</span>
          </span>
        </h1>

        <div className="features" aria-label="Core skills">
          <div className="feature"><b>React.js</b><span>/01</span></div>
          <div className="feature"><b>Kotlin</b><span>/02</span></div>
          <div className="feature"><b>Open source</b><span>/03</span></div>
        </div>

        <div className="creator">
          <span className="verified">✓</span>
          <span className="creator-copy">
            By Ebrahem Elmetwaly
            <span className="series">Frontend Developer · Mansoura, Egypt</span>
          </span>
        </div>

        <article className="glass-card" aria-label="Projects card">
          <div className="card-top">
            <div className="count">
              <strong>+{projects.length}</strong>
              <small>real projects</small>
            </div>
            <span className="eye" aria-hidden="true">👁️</span>
          </div>
          <p className="card-copy">
            Explore clean interfaces, crafted
            <br />
            for a new kind of presence.
          </p>
          <div className="card-bottom">
            <span className="start">
              Start
              <br />
              <strong>exploring</strong>
            </span>
            <button
              className="shuffle"
              onClick={next}
              aria-label="Next project"
              title="Next project"
            >
              🔀
            </button>
            <a className="play" href="#projects" aria-label="Go to projects">
              ▶
            </a>
          </div>
        </article>

        <div className="ghost ghost-one" aria-hidden="true">FRONT</div>
        <div className="ghost ghost-two" aria-hidden="true">END</div>

        <div className="hero-photo">
          <img src={profile.photo} alt={profile.name} />
          <span className="hero-badge">⚛️ React.js Developer</span>
        </div>

        <article className="material" aria-label="Selected project">
          <div className="material-pill">
            <div className="material-thumb">
              <img
                src={`${import.meta.env.BASE_URL}${project.image}`}
                alt={project.title}
              />
            </div>
            <div className="material-copy">
              <small>{project.category}</small>
              <b>{project.title}</b>
            </div>
            <button
              className="material-next"
              onClick={next}
              aria-label="Next project"
            >
              ↘
            </button>
          </div>
        </article>

        <div className="gallery" aria-label="Choose a project">
          {projects.map((item, i) => (
            <button
              key={item.title}
              className={i === selected ? "avatar active" : "avatar"}
              onClick={() => setSelected(i)}
              aria-label={item.title}
              title={item.title}
            >
              <img
                src={`${import.meta.env.BASE_URL}${item.image}`}
                alt={item.title}
              />
            </button>
          ))}
        </div>

        <div className="socials">
          <a
            className="social"
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            title="GitHub"
          >
            GH
          </a>
          <a
            className="social"
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            title="LinkedIn"
          >
            in
          </a>
        </div>
      </section>

      {/* المشاريع */}
      <section className="section" id="projects">
        <h2 className="section-title">Projects</h2>
        <p className="section-sub">
          Real projects, built and published. Click any project to open it.
        </p>
        <div className="projects-grid">
          {projects.map((item, i) => (
            <a
              className="project-card"
              key={item.title}
              href={item.link}
              target="_blank"
              rel="noreferrer"
              onMouseEnter={() => setSelected(i)}
            >
              <div className="project-visual">
                <img
                  src={`${import.meta.env.BASE_URL}${item.image}`}
                  alt={`${item.title} icon`}
                />
                <b>{String(i + 1).padStart(2, "0")}</b>
              </div>
              <div className="project-body">
                <small>{item.category}</small>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <div className="tools">
                  {item.tools.map((tool) => (
                    <span key={tool}>{tool}</span>
                  ))}
                </div>
                <span className="open-link">Open project ↗</span>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* نبذة ومهارات وخدمات */}
      <section className="section" id="about">
        <h2 className="section-title">About</h2>
        <div className="about-grid">
          <div className="glass-panel">
            {aboutText.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <div className="glass-panel">
            {skillGroups.map((group) => (
              <div className="skill-group" key={group.title}>
                <h3>{group.title}</h3>
                <div className="tools">
                  {group.skills.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="services-grid">
          {services.map((service, i) => (
            <article className="glass-panel service" key={service.title}>
              <b>{String(i + 1).padStart(2, "0")}</b>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </article>
          ))}
        </div>
      </section>

      {/* التواصل */}
      <section className="section" id="contact">
        <h2 className="section-title">Contact</h2>
        <p className="section-sub">
          Have a project in mind? Find me on{" "}
          <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>{" "}
          and{" "}
          <a href={profile.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          .
        </p>
        {sent ? (
          <p className="sent-msg">
            🎉 Thanks! Your message was noted. (Demo form — reach me on
            LinkedIn for a real reply.)
          </p>
        ) : (
          <form
            className="contact-form glass-panel"
            onSubmit={(event) => {
              event.preventDefault();
              setSent(true);
            }}
          >
            <input required placeholder="Your name" aria-label="Your name" />
            <input
              required
              type="email"
              placeholder="Your email"
              aria-label="Your email"
            />
            <textarea
              required
              rows="4"
              placeholder="Tell me about your project..."
              aria-label="Your message"
            />
            <button type="submit" className="send-btn">Send Message</button>
          </form>
        )}
        <footer className="footer">
          EBRAHEM ELMETWALY — Frontend Developer (React.js), Mansoura, Egypt
        </footer>
      </section>
    </main>
  );
}
