import { useState } from "react";
import PageLayout from "../components/PageLayout";
import Button from "../components/Button";
import "../styles/component/PageLayout/Contact.css";

const CONTACT_DETAILS = [
  { label: "Email", value: "melakusolomon94@gmail.com", icon: "✉" },
  { label: "Location", value: "Ethiopia, Addis Ababa", icon: "◎" },
  { label: "Availability", value: "Open to projects", icon: "◐" },
];

const EMPTY_FORM = { name: "", email: "", subject: "", message: "" };

export default function Contact() {
  const [form, setForm] = useState(EMPTY_FORM);
  const [sent, setSent] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    setSent(true);
  };

  const handleReset = () => {
    setSent(false);
    setForm(EMPTY_FORM);
  };

  return (
    <PageLayout>
      <div className="page-container">
        <div className="contact-header">
          <span className="contact-header__eyebrow animate-fade-up">
            Get In Touch
          </span>
          <h1 className="contact-header__title animate-fade-up-d1">
            Let's build something <em>great</em> together.
          </h1>
        </div>

        <div className="contact-grid">
          <div className="contact-info">
            <p className="contact-info__text">
              Have a project in mind? I'd love to hear about it. Send me a
              message and I'll get back to you within 24 hours.
            </p>

            <div className="contact-details">
              {CONTACT_DETAILS.map(({ label, value, icon }) => (
                <div key={label} className="contact-detail">
                  <div className="contact-detail__icon-wrap">{icon}</div>
                  <div>
                    <span className="contact-detail__label">{label}</span>
                    <span className="contact-detail__value">{value}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {sent ? (
            <div className="contact-success">
              <div className="contact-success__icon">✓</div>
              <h3 className="contact-success__title">Message Sent!</h3>
              <p className="contact-success__sub">
                Thanks for reaching out. I'll be in touch within 24 hours.
              </p>
              <Button variant="outline" onClick={handleReset}>
                Send Another
              </Button>
            </div>
          ) : (
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-field">
                  <label className="form-label" htmlFor="name">Name *</label>
                  <input
                    id="name"
                    name="name"
                    className="form-input"
                    placeholder="Your name"
                    value={form.name}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-field">
                  <label className="form-label" htmlFor="email">Email *</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    className="form-input"
                    placeholder="your@email.com"
                    value={form.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="form-field">
                <label className="form-label" htmlFor="subject">Subject</label>
                <input
                  id="subject"
                  name="subject"
                  className="form-input"
                  placeholder="Project inquiry"
                  value={form.subject}
                  onChange={handleChange}
                />
              </div>

              <div className="form-field">
                <label className="form-label" htmlFor="message">Message *</label>
                <textarea
                  id="message"
                  name="message"
                  className="form-textarea"
                  placeholder="Tell me about your project..."
                  value={form.message}
                  onChange={handleChange}
                  rows={5}
                  required
                />
              </div>

              <button type="submit" className="form-submit">
                Send Message →
              </button>
            </form>
          )}
        </div>
      </div>
    </PageLayout>
  );
}
