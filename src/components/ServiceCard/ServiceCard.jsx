import PropTypes from "prop-types";
import "./ServiceCard.css";

function ServiceCard({ icon, title, description }) {
  return (
    <article className="service-card">
      <div className="service-icon">
        <i className={`ti ${icon}`} aria-hidden="true" />
      </div>
      <h3>{title}</h3>
      <p>{description}</p>
    </article>
  );
}

ServiceCard.propTypes = {
  icon: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
};

export default ServiceCard;
