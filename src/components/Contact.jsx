import { useState } from "react";
import SectionTitle from "./SectionTitle.jsx";

// نموذج تواصل بتحقق بسيط من الإدخال
// ملحوظة: الإرسال الحقيقي يحتاج خدمة بريد لاحقًا،
// حاليًا نتحقق من البيانات ونعرض رسالة نجاح فقط.
export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm({ ...form, [name]: value });
  }

  function handleSubmit(event) {
    event.preventDefault(); // منع إعادة تحميل الصفحة

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setError("Please fill in all fields.");
      return;
    }
    if (!form.email.includes("@")) {
      setError("Please enter a valid email address.");
      return;
    }

    setError("");
    setSent(true);
    setForm({ name: "", email: "", message: "" });
  }

  return (
    <section id="contact" className="section">
      <SectionTitle title="Contact Me" subtitle="05 — Contact" />

      <form className="contact-form" onSubmit={handleSubmit}>
        <label>
          Your Name
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Enter your name"
          />
        </label>

        <label>
          Your Email
          <input
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Enter your email"
          />
        </label>

        <label>
          Message
          <textarea
            name="message"
            rows="5"
            value={form.message}
            onChange={handleChange}
            placeholder="Write your message..."
          />
        </label>

        {error && <p className="form-error">{error}</p>}
        {sent && (
          <p className="form-success">
            Thank you! Your message has been received.
          </p>
        )}

        <button className="btn btn-primary" type="submit">
          Send Message
        </button>
      </form>
    </section>
  );
}
