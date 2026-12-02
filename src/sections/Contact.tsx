import { useState, type FormEvent } from "react";
import emailjs from "@emailjs/browser";
import { Section } from "../components/Section";
import { profile } from "../data/content";

type Status = { type: "" | "success" | "error"; message: string };

export const Contact = () => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [isLoading, setIsLoading] = useState(false);
  const [status, setStatus] = useState<Status>({ type: "", message: "" });

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setStatus({ type: "", message: "" });

    try {
      const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
      const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
      const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_ID;

      if (!serviceId || !templateId || !publicKey) {
        throw new Error("EmailJS configuration is missing. Check the environment variables.");
      }

      await emailjs.send(serviceId, templateId, { ...formData }, publicKey);
      setStatus({ type: "success", message: "Message sent! I'll get back to you soon." });
      setFormData({ name: "", email: "", message: "" });
    } catch (error) {
      console.error("EmailJS error: ", error);
      setStatus({
        type: "error",
        message: error instanceof Error ? error.message : "Failed to send message. Please try again later.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const set = (key: keyof typeof formData) => (e: { target: { value: string } }) =>
    setFormData({ ...formData, [key]: e.target.value });

  return (
    <Section id="contact">
      <div className="eyebrow">V · Contact</div>
      <h2>
        Send me a <em>message</em>
      </h2>
      <p>I'm looking for new grad roles and collaborations on exciting projects. Whether it's an opportunity or just a hello, my inbox is open.</p>
      <div className="contact-links">
        <a href={`mailto:${profile.email}`}>
          <b>Email</b>
          {profile.email}
        </a>
        <a href={profile.linkedin} target="_blank" rel="noreferrer">
          <b>LinkedIn</b>thomas-ngo
        </a>
        <a href={profile.github} target="_blank" rel="noreferrer">
          <b>GitHub</b>chauu335
        </a>
        <span>
          <b>Based in</b>
          {profile.location}
        </span>
      </div>
      <form className="frame" onSubmit={handleSubmit}>
        <label className="field">
          <span>Name</span>
          <input required value={formData.name} onChange={set("name")} placeholder="Your name" autoComplete="name" />
        </label>
        <label className="field">
          <span>Email</span>
          <input type="email" required value={formData.email} onChange={set("email")} placeholder="you@email.com" autoComplete="email" />
        </label>
        <label className="field">
          <span>Message</span>
          <textarea rows={4} required value={formData.message} onChange={set("message")} placeholder="Leave your message here" />
        </label>
        <div className="form-actions">
          <button className="btn solid" type="submit" disabled={isLoading}>
            {isLoading ? "Sending…" : "Send message"}
          </button>
        </div>
        {status.type && (
          <div role="alert" className={`status ${status.type}`}>
            {status.message}
          </div>
        )}
      </form>
      <div className="colophon">© {new Date().getFullYear()} Duc Hoang Chau Ngo</div>
    </Section>
  );
};
