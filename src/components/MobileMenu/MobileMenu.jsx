import PropTypes from "prop-types";
import "./MobileMenu.css";

function MobileMenu({ links, activeItem, onNavigate, onClose }) {
  return (
    <div className="mobile-menu">
      <button className="mobile-menu-close" type="button" onClick={onClose}>
        <i className="ti ti-x" aria-hidden="true" />
      </button>
      <div className="mobile-menu-items">
        {links.map((link) => (
          <button
            key={link}
            type="button"
            className={`mobile-menu-link ${activeItem === link ? "active" : ""}`}
            onClick={() => onNavigate(link)}
          >
            {link}
          </button>
        ))}
      </div>
    </div>
  );
}

MobileMenu.propTypes = {
  links: PropTypes.arrayOf(PropTypes.string).isRequired,
  activeItem: PropTypes.string.isRequired,
  onNavigate: PropTypes.func.isRequired,
  onClose: PropTypes.func.isRequired,
};

export default MobileMenu;
