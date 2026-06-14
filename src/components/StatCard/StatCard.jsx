import PropTypes from "prop-types";
import "./StatCard.css";

function StatCard({ icon, value, label, color }) {
  return (
    <article className="stat-card">
      <div className="stat-card-icon" style={{ backgroundColor: `${color}18`, color }}>
        <i className={`ti ${icon}`} aria-hidden="true" />
      </div>
      <div>
        <div className="stat-card-value">{value}</div>
        <div className="stat-card-label">{label}</div>
      </div>
    </article>
  );
}

StatCard.propTypes = {
  icon: PropTypes.string.isRequired,
  value: PropTypes.string.isRequired,
  label: PropTypes.string.isRequired,
  color: PropTypes.string.isRequired,
};

export default StatCard;
