import PropTypes from "prop-types";
import photo from "../../assets/photo.png";
import "./Hero.css";

function Hero({ typed, onNavigate }) {
  const configItems = [
    ["ti-brand-github", "#6366f1"],
    ["ti-brand-linkedin", "#0ea5e9"],
    ["ti-mail", "#10b981"],
  ];

  return (
    <section id="home" className="hero-section">
      <div className="hero-grid">
        <div>
          <div className="hero-banner">👋 Available for freelance & full-time</div>
          <h1 className="hero-heading">
            Hi, I'm <span>Mohanraj</span>
          </h1>
          <p className="hero-subtitle">
            <span>{typed}</span>
            <span className="hero-cursor">|</span>
          </p>
          <p className="hero-copy">
            I craft scalable web apps, elegant mobile experiences, and powerful software solutions — based in Karur,
            Tamil Nadu. Passionate about clean code and user-centric design.
          </p>
          <div className="hero-actions">
            <button type="button" className="btn-primary" onClick={() => onNavigate("Projects")}>View My Work</button>
            <button type="button" className="btn-outline" onClick={() => onNavigate("Contact")}>Hire Me</button>
          </div>
          <div className="hero-socials">
            {configItems.map(([icon, color]) => (
              <button key={icon} type="button" className="hero-social-button" style={{ color, borderColor: `${color}33` }}>
                <i className={`ti ${icon}`} aria-hidden="true" />
              </button>
            ))}
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-avatar">
            <img src={photo} alt="Mohanraj portrait" />
          </div>
          <div className="hero-stat hero-stat-top">
            <div className="hero-stat-value">3+ yrs</div>
            <div className="hero-stat-label">Experience</div>
          </div>
          <div className="hero-stat hero-stat-bottom">
            <div className="hero-stat-value">12+</div>
            <div className="hero-stat-label">Projects</div>
          </div>
        </div>
      </div>
    </section>
  );
}

Hero.propTypes = {
  typed: PropTypes.string.isRequired,
  onNavigate: PropTypes.func.isRequired,
};

export default Hero;
