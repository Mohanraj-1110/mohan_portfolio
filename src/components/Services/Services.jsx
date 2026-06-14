import { memo } from "react";
import PropTypes from "prop-types";
import SectionTitle from "../SectionTitle/SectionTitle";
import ServiceCard from "../ServiceCard/ServiceCard";
import "./Services.css";

const Services = memo(function Services({ services }) {
  return (
    <section id="services" className="services-section">
      <div className="services-wrapper">
        <SectionTitle
          label="What I Offer"
          title="Services"
          description="From concept to deployment — I deliver end-to-end solutions that work."
        />
        <div className="services-grid">
          {services.map((service) => (
            <ServiceCard key={service.title} {...service} />
          ))}
        </div>
      </div>
    </section>
  );
});

Services.propTypes = {
  services: PropTypes.array.isRequired,
};

export default Services;
