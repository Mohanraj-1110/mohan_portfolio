import PropTypes from "prop-types";
import "./ProjectCard.css";

function ProjectCard({ tag, color, title, description, stack }) {
  return (
    <article className="project-card">
      <div className="project-card-top">
        <span className="project-tag" style={{ backgroundColor: `${color}20`, color }}>
          {tag}
        </span>
        <div className="project-actions">
          <i className="ti ti-external-link" aria-hidden="true" />
          <i className="ti ti-brand-github" aria-hidden="true" />
        </div>
      </div>
      <h3>{title}</h3>
      <p>{description}</p>
      <div className="project-stack">
        {stack.map((item) => (
          <span key={item}>{item}</span>
        ))}
      </div>
    </article>
  );
}

ProjectCard.propTypes = {
  tag: PropTypes.string.isRequired,
  color: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  stack: PropTypes.arrayOf(PropTypes.string).isRequired,
};

export default ProjectCard;
