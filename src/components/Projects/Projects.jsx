import { memo } from "react";
import PropTypes from "prop-types";
import SectionTitle from "../SectionTitle/SectionTitle";
import ProjectCard from "../ProjectCard/ProjectCard";
import "./Projects.css";

const Projects = memo(function Projects({ projects, filter, onFilterChange }) {
  const filters = ["All", "Web", "Mobile", "Software"];

  return (
    <section id="projects" className="projects-section">
      <div className="projects-wrapper">
        <SectionTitle label="My Work" title="Featured Projects" />
        <div className="project-filter-group">
          {filters.map((option) => (
            <button
              key={option}
              type="button"
              className={`project-filter ${filter === option ? "active" : ""}`}
              onClick={() => onFilterChange(option)}
            >
              {option}
            </button>
          ))}
        </div>
        <div className="projects-grid">
          {projects.map((project) => (
            <ProjectCard key={project.title} {...project} />
          ))}
        </div>
      </div>
    </section>
  );
});

Projects.propTypes = {
  projects: PropTypes.array.isRequired,
  filter: PropTypes.string.isRequired,
  onFilterChange: PropTypes.func.isRequired,
};

export default Projects;
