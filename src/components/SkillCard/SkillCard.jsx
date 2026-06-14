import PropTypes from "prop-types";
import "./SkillCard.css";

function SkillCard({ category, icon, items }) {
  return (
    <article className="skill-card">
      <div className="skill-card-header">
        <div className="skill-icon">
          <i className={`ti ${icon}`} aria-hidden="true" />
        </div>
        <h3>{category}</h3>
      </div>
      <div className="skill-list">
        {items.map(({ name, level }) => (
          <div className="skill-row" key={name}>
            <div className="skill-meta">
              <span>{name}</span>
              <span>{level}%</span>
            </div>
            <div className="skill-bar">
              <div className="skill-bar-fill" style={{ width: `${level}%` }} />
            </div>
          </div>
        ))}
      </div>
    </article>
  );
}

SkillCard.propTypes = {
  category: PropTypes.string.isRequired,
  icon: PropTypes.string.isRequired,
  items: PropTypes.arrayOf(
    PropTypes.shape({
      name: PropTypes.string.isRequired,
      level: PropTypes.number.isRequired,
    })
  ).isRequired,
};

export default SkillCard;
