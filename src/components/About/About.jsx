import SectionTitle from "../SectionTitle/SectionTitle";
import "./About.css";

function About({ onNavigate }) {
  const stats = [
    { value: "12+", label: "Projects Done", icon: "ti-folder", color: "#14b8a6" },
    { value: "3+", label: "Years Exp.", icon: "ti-clock", color: "#f59e0b" },
    { value: "99%", label: "Client Satis.", icon: "ti-heart", color: "#f43f5e" },
  ];

  const details = [
    ["Name", "Mohanraj"],
    ["Location", "Karur, Tamil Nadu"],
    ["Languages", "Tamil, English"],
    ["Availability", "Open to Work"],
  ];

  return (
    <section id="about" className="about-section">
      <div className="about-grid">
        <div>
          <SectionTitle
            label="Who I Am"
            title="Passionate Developer from Tamil Nadu"
            description="I'm Mohanraj — a developer based in the Karur / Trichy region with a deep love for turning ideas into products that people actually use. Whether it's a sleek web dashboard, a mobile app, or a backend system, I bring curiosity and craftsmanship to every project."
          />
          <p className="about-copy">
            I have hands-on experience with legal document automation, petroleum industry tools, and multilingual (Tamil) digital services — solving real-world problems with practical technology.
          </p>
          <div className="about-details">
            {details.map(([label, value]) => (
              <div key={label} className="about-detail-item">
                <span>{label}</span>
                <strong>{value}</strong>
              </div>
            ))}
          </div>
          <button type="button" className="btn-primary" onClick={() => onNavigate("Resume")}>Download Resume</button>
        </div>
        <div className="about-stats">
          {stats.map(({ value, label, icon, color }) => (
            <article className="stat-card" key={label}>
              <div className="stat-icon" style={{ backgroundColor: `${color}18`, color }}>
                <i className={`ti ${icon}`} aria-hidden="true" />
              </div>
              <div>
                <div className="stat-value">{value}</div>
                <div className="stat-label">{label}</div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default About;
