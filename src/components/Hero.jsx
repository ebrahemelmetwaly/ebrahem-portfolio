import { profile } from "../data/portfolioData.js";

// واجهة مجلة: اسم عملاق خلف صورة كبيرة وشارة دوّارة
export default function Hero() {
  return (
    <section id="home" className="hero">
      <p className="issue-line">
        <span>Portfolio — Vol. 01</span>
        <span>{profile.location}</span>
        <span>Frontend Developer</span>
      </p>

      <h1 className="giant-name" aria-label={profile.name}>
        EBRAHEM
      </h1>

      <div className="hero-stage">
        <div className="hero-side left">
          <p className="side-label">Currently</p>
          <p>NTI Frontend trainee, specializing in React.js</p>
          <p className="side-label">Also</p>
          <p>Android apps with Kotlin & Jetpack Compose</p>
        </div>

        <div className="hero-photo">
          <img src={profile.photo} alt={profile.name} />
          <span className="sticker sticker-one">Open to work ✦</span>
          <span className="sticker sticker-two">React.js ⚛</span>
          <svg className="rotating-badge" viewBox="0 0 120 120" aria-hidden="true">
            <defs>
              <path id="circlePath" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" />
            </defs>
            <text>
              <textPath href="#circlePath">
                CLEAN CODE • LIVELY UI • CLEAN CODE • LIVELY UI •
              </textPath>
            </text>
            <text x="60" y="68" textAnchor="middle" className="badge-star">✦</text>
          </svg>
        </div>

        <div className="hero-side right">
          <p className="side-label">I build</p>
          <p>Web interfaces, Android apps & full-stack products</p>
          <div className="hero-buttons">
            <a className="btn btn-primary" href="#projects">View projects</a>
            <a className="btn btn-outline" href="#contact">Contact me</a>
          </div>
          <div className="hero-social">
            <a href={profile.github} target="_blank" rel="noreferrer">GitHub ↗</a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
          </div>
        </div>
      </div>

      <h2 className="giant-sub">ELMETWALY</h2>
      <p className="scroll-hint">Scroll to explore ↓</p>
    </section>
  );
}
