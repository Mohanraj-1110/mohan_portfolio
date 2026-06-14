import { memo } from "react";
import PropTypes from "prop-types";
import SkillCard from "../SkillCard/SkillCard";
import SectionTitle from "../SectionTitle/SectionTitle";
import "./Skills.css";

const Skills = memo(function Skills({ skills }) {
  return (
    <section id="skills" className="skills-section">
      <div className="skills-wrapper">
        <SectionTitle label="What I Know" title="Technical Skills" />
        <div className="skills-grid">
          {skills.map((skill) => (
            <SkillCard key={skill.category} {...skill} />
          ))}
        </div>
      </div>
    </section>
  );
});

Skills.propTypes = {
  skills: PropTypes.array.isRequired,
};

export default Skills;
