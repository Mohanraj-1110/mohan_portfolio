import PropTypes from "prop-types";
import SectionTitle from "../SectionTitle/SectionTitle";
import "./Education.css";

function Education({ items }) {
  return (
    <section id="education" className="education-section">
      <div className="content-wrapper">
        <SectionTitle label="My Background" title="Education" />
        <div className="timeline">
          {items.map(({ degree, year, institution, grade }) => (
            <article className="timeline-card" key={degree}>
              <div className="timeline-meta">
                <h3>{degree}</h3>
                <span>{year}</span>
              </div>
              <p>{institution}</p>
              <span className="timeline-tag">{grade}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

Education.propTypes = {
  items: PropTypes.arrayOf(
    PropTypes.shape({
      degree: PropTypes.string.isRequired,
      institution: PropTypes.string.isRequired,
      year: PropTypes.string.isRequired,
      grade: PropTypes.string.isRequired,
    })
  ).isRequired,
};

export default Education;
