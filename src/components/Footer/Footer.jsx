import PropTypes from "prop-types";
import "./Footer.css";

function Footer({ links, onNavigate }) {
  return (
    <footer className="site-footer">
      <div className="site-footer-brand">Mohanraj</div>
      <p>Web · Mobile · Software Developer — Karur, Tamil Nadu</p>
      <div className="footer-links">
        {links.map((link) => (
          <button key={link} type="button" className="footer-link" onClick={() => onNavigate(link)}>
            {link}
          </button>
        ))}
      </div>
      <p className="footer-copyright">© 2026 Mohanraj. Built with React & Tailwind CSS · All rights reserved.</p>
    </footer>
  );
}

Footer.propTypes = {
  links: PropTypes.arrayOf(PropTypes.string).isRequired,
  onNavigate: PropTypes.func.isRequired,
};

export default Footer;
