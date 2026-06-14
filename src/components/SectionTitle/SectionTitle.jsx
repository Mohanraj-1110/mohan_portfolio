import PropTypes from "prop-types";
import "./SectionTitle.css";

function SectionTitle({ label, title, description }) {
  return (
    <div className="section-title-block">
      {label && <div className="section-label">{label}</div>}
      {title && <h2 className="section-title">{title}</h2>}
      {description && <p className="section-desc">{description}</p>}
    </div>
  );
}

SectionTitle.propTypes = {
  label: PropTypes.string,
  title: PropTypes.string,
  description: PropTypes.string,
};

export default SectionTitle;
