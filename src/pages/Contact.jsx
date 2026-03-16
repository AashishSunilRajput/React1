import { useState } from "react";
import { submitContact } from "../services/api";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    contact_number: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);
    try {
      const payload = {
        name: formData.name,
        email: formData.email,
        contact: formData.contact_number,
        subject: formData.subject,
        message: formData.message,
      };
      await submitContact(payload);
      setStatus({ type: "success", message: "Message sent successfully! We'll get back to you soon." });
      setFormData({ name: "", email: "", contact_number: "", subject: "", message: "" });
    } catch (err) {
      setStatus({ type: "error", message: err.message || "Failed to send message." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="contact-page">
      <div className="contact-hero">
        <h1>Get in Touch</h1>
        <p>Have a question or want to work together? Drop us a line.</p>
      </div>

      <div className="contact-wrapper">
        <div className="contact-info">
          <div className="contact-info-card">
            <div className="contact-info-icon">✉️</div>
            <h3>Email</h3>
            <a href="mailto:ashish@gmail.com">ashish@gmail.com</a>
          </div>
          <div className="contact-info-card">
            <div className="contact-info-icon">📍</div>
            <h3>Location</h3>
            <p>Available worldwide</p>
          </div>
        </div>

        <div className="contact-form-card">
          <h2>Send a Message</h2>
          <form onSubmit={handleSubmit} className="contact-form">
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input
                id="name"
                name="name"
                type="text"
                placeholder="Your name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="you@example.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="contact_number">Contact Number</label>
              <input
                id="contact_number"
                name="contact_number"
                type="tel"
                placeholder="+91 98765 43210"
                value={formData.contact_number}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="subject">Subject</label>
              <input
                id="subject"
                name="subject"
                type="text"
                placeholder="What is this regarding?"
                value={formData.subject}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                placeholder="How can we help?"
                value={formData.message}
                onChange={handleChange}
                required
                rows={5}
              />
            </div>
            <button type="submit" className="contact-submit-btn" disabled={loading}>
              {loading ? (
                <>
                  <span className="btn-spinner" aria-hidden="true" />
                  Sending...
                </>
              ) : (
                "Send Message"
              )}
            </button>
            {status && (
              <div className={`contact-status ${status.type}`}>
                {status.type === "success" ? "✓" : "!"} {status.message}
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;
