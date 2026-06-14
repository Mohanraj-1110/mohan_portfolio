import { useMemo, useCallback } from "react";
import PropTypes from "prop-types";
import "./Navbar.css";

function Navbar({ links, activeItem, onNavigate, menuOpen, onToggleMenu }) {
  const navItems = useMemo(() => links, [links]);

  const handleClick = useCallback(
    (link) => {
      onNavigate(link);
    },
    [onNavigate]
  );

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <div className="brand">Mohanraj</div>
        <nav className="desktop-nav">
          {navItems.map((link) => (
            <button
              key={link}
              type="button"
              className={`nav-link ${activeItem === link ? "active" : ""}`}
              onClick={() => handleClick(link)}
            >
              {link}
            </button>
          ))}
        </nav>
        <button className="nav-toggle" type="button" onClick={onToggleMenu}>
          <i className={`ti ${menuOpen ? "ti-x" : "ti-menu-2"}`} aria-hidden="true" />
        </button>
      </div>
    </header>
  );
}

Navbar.propTypes = {
  links: PropTypes.arrayOf(PropTypes.string).isRequired,
  activeItem: PropTypes.string.isRequired,
  onNavigate: PropTypes.func.isRequired,
  menuOpen: PropTypes.bool.isRequired,
  onToggleMenu: PropTypes.func.isRequired,
};

export default Navbar;
