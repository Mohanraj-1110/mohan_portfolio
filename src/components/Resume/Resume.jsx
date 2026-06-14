import PropTypes from "prop-types";
import SectionTitle from "../SectionTitle/SectionTitle";
import "./Resume.css";

function Resume({ onDownload }) {
  return (
    <section id="resume" className="resume-section">
      <div className="content-wrapper resume-card">
        <SectionTitle label="Download" title="My Resume" description="My resume covers my full experience — skills, projects, education, and certifications — in a clean, professional format ready for employers and clients." />
        <div className="resume-download-card">
          <div className="resume-icon-wrapper">
            <i className="ti ti-file-text" aria-hidden="true" />
          </div>
          <div>
            <h3>Mohanraj — Full Stack Developer</h3>
            <p>PDF • Updated June 2026</p>
          </div>
          <button type="button" className="btn-primary" onClick={onDownload}>Download PDF Resume</button>
        </div>
      </div>
    </section>
  );
}

Resume.propTypes = {
  onDownload: PropTypes.func,
};

Resume.defaultProps = {
  onDownload: () => {},
};

export default Resume;
