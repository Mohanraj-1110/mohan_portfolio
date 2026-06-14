import PropTypes from "prop-types";
import SectionTitle from "../SectionTitle/SectionTitle";
import "./Contact.css";

function Contact({ formData, formSent, onChange, onSubmit }) {
  return (
    <section id="contact" className="contact-section">
      <div className="content-wrapper contact-grid">
        <div>
          <SectionTitle
            label="Let's Talk"
            title="Contact Me"
            description="Have a project in mind or want to work together? Send me a message and I'll get back to you within 24 hours."
          />
          <div className="contact-list">
            {[
              ["ti-map-pin", "Location", "Karur, Tamil Nadu, India"],
              ["ti-mail", "Email", "smohanraj1110@gmail.com"],
              ["ti-phone", "Phone", "+91 82486 61097"],
              ["ti-clock", "Working Hours", "Mon – Sat, 9am – 7pm IST"],
            ].map(([icon, label, value]) => (
              <div key={label} className="contact-item">
                <div className="contact-icon">
                  <i className={`ti ${icon}`} aria-hidden="true" />
                </div>
                <div>
                  <span>{label}</span>
                  <strong>{value}</strong>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="contact-form-card">
          {formSent ? (
            <div className="message-sent-state">
              <i className="ti ti-circle-check" aria-hidden="true" />
              <h3>Message Sent!</h3>
              <p>I'll get back to you within 24 hours.</p>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="contact-form">
              <div className="contact-fields-grid">
                <input
                  className="input-field"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={(event) => onChange("name", event.target.value)}
                  required
                />
                <input
                  className="input-field"
                  type="email"
                  placeholder="Email Address"
                  value={formData.email}
                  onChange={(event) => onChange("email", event.target.value)}
                  required
                />
              </div>
              <input
                className="input-field"
                placeholder="Subject"
                value={formData.subject}
                onChange={(event) => onChange("subject", event.target.value)}
                required
              />
              <textarea
                className="input-field"
                rows={5}
                placeholder="Your message..."
                value={formData.message}
                onChange={(event) => onChange("message", event.target.value)}
                required
              />
              <button type="submit" className="btn-primary submit-button">Send Message</button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

Contact.propTypes = {
  formData: PropTypes.shape({
    name: PropTypes.string,
    email: PropTypes.string,
    subject: PropTypes.string,
    message: PropTypes.string,
  }).isRequired,
  formSent: PropTypes.bool.isRequired,
  onChange: PropTypes.func.isRequired,
  onSubmit: PropTypes.func.isRequired,
};

export default Contact;
