import { useState } from "react";
import { toast } from "react-toastify";
import { IconMail, IconWhatsapp } from "../components/Icons";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sending, setSending] = useState(false);

  function handleChange(e) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    setSending(true);
    setTimeout(() => {
      setSending(false);
      toast.success("Message sent! We'll get back to you soon.");
      setForm({ name: "", email: "", subject: "", message: "" });
    }, 1200);
  }

  return (
    <div className="page contact-page">
      <div className="page-header">
        <h1>Contact Us</h1>
        <p>We'd love to hear from you</p>
      </div>

      <div className="contact-layout">
        <form className="contact-form" onSubmit={handleSubmit}>
          <label>
            Name
            <input name="name" required value={form.name} onChange={handleChange} />
          </label>
          <label>
            Email
            <input name="email" type="email" required value={form.email} onChange={handleChange} />
          </label>
          <label>
            Subject
            <input name="subject" required value={form.subject} onChange={handleChange} />
          </label>
          <label>
            Message
            <textarea name="message" rows={5} required value={form.message} onChange={handleChange} />
          </label>
          <button type="submit" className="btn-primary btn-lg" disabled={sending}>
            {sending ? "Sending..." : "Send Message"}
          </button>
        </form>

        <aside className="contact-info">
          <h2>Get in Touch</h2>
          <ul>
            <li>
              <IconMail />
              <div>
                <strong>Email</strong>
                <a href="mailto:hello@novamart.ng">hello@novamart.ng</a>
              </div>
            </li>
            <li>
              <IconWhatsapp />
              <div>
                <strong>Phone / WhatsApp</strong>
                <a href="https://wa.me/2348012345678">+234 801 234 5678</a>
              </div>
            </li>
            <li>
              <span className="info-emoji">📍</span>
              <div>
                <strong>Address</strong>
                <p>12 Admiralty Way, Lekki Phase 1, Lagos, Nigeria</p>
              </div>
            </li>
            <li>
              <span className="info-emoji">🕐</span>
              <div>
                <strong>Business Hours</strong>
                <p>Mon – Sat: 9:00 AM – 6:00 PM</p>
              </div>
            </li>
          </ul>
          <div className="map-placeholder">
            <p>🗺 Map placeholder — Lekki, Lagos</p>
          </div>
        </aside>
      </div>
    </div>
  );
}
