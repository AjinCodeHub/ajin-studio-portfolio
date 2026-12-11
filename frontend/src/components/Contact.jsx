import { useState } from "react";
import { ArrowUpRight, Github, Linkedin, Mail, Send } from "lucide-react";

export default function Contact({ contact }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState({ type: "", text: "" });
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setStatus({ type: "", text: "" });

    const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT || "/api/contact/";

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(form),
      });

      const isJson = response.headers.get("content-type")?.includes("application/json");
      if (!isJson) {
        throw new Error("Non-JSON response (static host)");
      }

      const data = await response.json();

      if (response.ok) {
        setStatus({
          type: "success",
          text: data.message || "Thank you! Your message has been sent.",
        });
        setForm({ name: "", email: "", subject: "", message: "" });
      } else {
        const firstError = data?.errors
          ? Object.values(data.errors).flat().join(" ")
          : "Please check your inputs and try again.";
        setStatus({ type: "error", text: firstError });
      }
    } catch {
      const mailtoSubject = encodeURIComponent(
        form.subject || `Portfolio inquiry from ${form.name}`
      );
      const mailtoBody = encodeURIComponent(
        `From: ${form.name} (${form.email})\n\n${form.message}`
      );
      window.location.href = `mailto:${contact.email}?subject=${mailtoSubject}&body=${mailtoBody}`;
      setStatus({
        type: "success",
        text: `Opening your email app to send directly to ${contact.email}.`,
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="section band-gray">
      <div className="wrap">
        <div className="section-banner" data-reveal>
          <span className="section-kicker sticker-pill violet">05 / GET IN TOUCH</span>
          <h2 className="display-banner">CONTACT</h2>
        </div>

        <div className="contact-grid">
          <div data-reveal>
            <p className="hero-lead" style={{ marginTop: 0 }}>
              Open to full-time Python, Django, Full-Stack, and AI Application Developer roles
              in Bengaluru, hybrid, or remote. Reach out directly or send a note using the form.
            </p>

            <div className="contact-cards">
              <a href={`mailto:${contact.email}`} className="contact-item">
                <div className="contact-item-left">
                  <Mail size={19} />
                  <div>
                    <span className="contact-item-label">Email</span>
                    <span className="contact-item-value">{contact.email}</span>
                  </div>
                </div>
                <ArrowUpRight size={17} />
              </a>

              <a
                href={contact.linkedin}
                target="_blank"
                rel="noreferrer"
                className="contact-item"
              >
                <div className="contact-item-left">
                  <Linkedin size={19} />
                  <div>
                    <span className="contact-item-label">LinkedIn</span>
                    <span className="contact-item-value">linkedin.com/in/ajin31</span>
                  </div>
                </div>
                <ArrowUpRight size={17} />
              </a>

              <a
                href={contact.github}
                target="_blank"
                rel="noreferrer"
                className="contact-item"
              >
                <div className="contact-item-left">
                  <Github size={19} />
                  <div>
                    <span className="contact-item-label">GitHub</span>
                    <span className="contact-item-value">github.com/AjinCodeHub</span>
                  </div>
                </div>
                <ArrowUpRight size={17} />
              </a>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit} data-reveal>
            <div className="contact-to-bar">
              <span className="contact-to-label">To</span>
              <span className="contact-to-value">{contact.email}</span>
            </div>

            <div className="form-row">
              <div className="field">
                <label htmlFor="name">Your Name</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  placeholder="Jane Doe"
                  value={form.name}
                  onChange={handleChange}
                />
              </div>

              <div className="field">
                <label htmlFor="email">From (Your Email)</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder="your.email@example.com"
                  value={form.email}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="field">
              <label htmlFor="subject">Subject</label>
              <input
                id="subject"
                name="subject"
                type="text"
                placeholder="Python / Full-Stack Opportunity"
                value={form.subject}
                onChange={handleChange}
              />
            </div>

            <div className="field">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                rows="4"
                required
                placeholder="Tell me about the role or project..."
                value={form.message}
                onChange={handleChange}
              />
            </div>

            {status.text && (
              <div className={`form-feedback ${status.type}`} role="status">
                {status.text}
              </div>
            )}

            <button type="submit" className="btn btn-primary" disabled={submitting}>
              <Send size={16} />
              <span>{submitting ? "Sending..." : "Send Message"}</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

