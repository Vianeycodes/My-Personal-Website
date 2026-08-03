"use client";

import emailjs from "@emailjs/browser";
import { FormEvent, useState } from "react";
import { Send } from "lucide-react";

export function ContactForm() {
  const [status, setStatus] = useState("");
  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;
    if (!serviceId || !templateId || !publicKey) {
      setStatus("EmailJS is not configured yet. Use the email link for now.");
      return;
    }
    setStatus("Sending...");
    try {
      await emailjs.sendForm(serviceId, templateId, form, { publicKey });
      form.reset();
      setStatus("Message sent — thank you! I’ll reply soon.");
    } catch {
      setStatus("Something went wrong. Please email me directly.");
    }
  };

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="form-grid">
        <label>Name<input required name="from_name" placeholder="Your name" /></label>
        <label>Email<input required type="email" name="reply_to" placeholder="you@example.com" /></label>
        <label>Company<input name="company" placeholder="Optional" /></label>
        <label>Budget<select name="budget" defaultValue=""><option value="" disabled>Select range</option><option>$250–$500</option><option>$500–$1,000</option><option>$1,000–$2,500</option><option>$2,500+</option></select></label>
        <label>Timeline<select name="timeline" defaultValue=""><option value="" disabled>Select timeline</option><option>1–2 weeks</option><option>3–4 weeks</option><option>1–2 months</option><option>Flexible</option></select></label>
        <label>Project type<select name="project_type" defaultValue=""><option value="" disabled>Select type</option><option>Business website</option><option>Portfolio website</option><option>Landing page</option><option>Web application</option><option>AI integration</option></select></label>
      </div>
      <label>Tell me about your project<textarea required name="message" rows={6} placeholder="What are you building, and what should the website help you accomplish?" /></label>
      <button className="button primary" type="submit"><Send size={17} /> Send inquiry</button>
      <p className="form-status" role="status">{status}</p>
    </form>
  );
}
