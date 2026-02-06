import { useState } from "react";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import "./contact.css"; // <-- add this

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null);

  const FUNCTION_URL = import.meta.env.VITE_CONTACT_ENDPOINT;

  const validate = () => {
    const err = {};
    if (!form.name.trim()) err.name = "Name is required";
    if (!form.email.trim()) err.email = "Email is required";
    else if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email))
      err.email = "Invalid email";

    if (!form.message.trim()) err.message = "Message cannot be empty";

    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    if (!FUNCTION_URL) {
      setStatus("Endpoint not configured. Set VITE_CONTACT_ENDPOINT.");
      return;
    }
    setStatus(null);
    setLoading(true);
    try {
      const res = await fetch(FUNCTION_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) {
        const detail = await res.text();
        setStatus("Error sending message");
      } else {
        setSubmitted(true);
        setForm({ name: "", email: "", message: "" });
        setTimeout(() => setSubmitted(false), 3000);
      }
    } catch (_) {
      setStatus("Network error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="contact-section scroll-mt-24">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="contact-card"
      >
        <h2 className="contact-title">Contact</h2>

        <h3 className="contact-heading">Let's build something together.</h3>

        <p className="contact-desc">
          Whether you have a question, a project idea, or just want to say hi —
          feel free to reach out anytime!
        </p>

        <form onSubmit={handleSubmit} className="contact-form">
          {/* Name */}
          <div className="form-group">
            <label>Name</label>
            <input
              name="name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
            {errors.name && <p className="error-msg">{errors.name}</p>}
          </div>

          {/* Email */}
          <div className="form-group">
            <label>Email</label>
            <input
              name="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
            {errors.email && <p className="error-msg">{errors.email}</p>}
          </div>

          {/* Message */}
          <div className="form-group">
            <label>Message</label>
            <textarea
              rows={5}
              name="message"
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
            />
            {errors.message && <p className="error-msg">{errors.message}</p>}
          </div>

          <button type="submit" className="send-btn" disabled={loading}>
            {loading ? "Sending..." : submitted ? "Sent!" : "Send Message"}
          </button>
          {status && <p className="error-msg" style={{ marginTop: 8 }}>{status}</p>}
        </form>
      </motion.div>
    </section>
  );
}
