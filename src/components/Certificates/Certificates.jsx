import PropTypes from "prop-types";
import SectionTitle from "../SectionTitle/SectionTitle";
import "./Certificates.css";

function Certificates({ items }) {
  return (
    <section id="certificates" className="certificates-section">
      <div className="content-wrapper">
        <SectionTitle label="Credentials" title="Certificates" />
        <div className="certificates-grid">
          {items.map(({ name, issuer, year, icon }) => (
            <article className="certificate-card" key={name}>
              <div className="certificate-icon">
                <i className={`ti ${icon}`} aria-hidden="true" />
              </div>
              <div>
                <h3>{name}</h3>
                <p>{issuer}</p>
                <span>{year}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

Certificates.propTypes = {
  items: PropTypes.arrayOf(
    PropTypes.shape({
      name: PropTypes.string.isRequired,
      issuer: PropTypes.string.isRequired,
      year: PropTypes.string.isRequired,
      icon: PropTypes.string.isRequired,
    })
  ).isRequired,
};

export default Certificates;
