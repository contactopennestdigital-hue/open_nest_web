import { useState } from "react";
import emailjs from "@emailjs/browser";
import { ArrowRight, CheckCircle2, LoaderCircle } from "lucide-react";
import { projectTypes } from "../data/site.js";

const initialForm = {
  name: "",
  company: "",
  email: "",
  phone: "",
  projectType: "",
  budget: "",
  requirements: "",
  message: "",
};
const contactEmail = import.meta.env.VITE_CONTACT_EMAIL || "contact.opennestdigital@gmail.com";

export default function ContactForm() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");

  const update = (event) => setForm((current) => ({ ...current, [event.target.name]: event.target.value }));

  const submit = async (event) => {
    event.preventDefault();
    setError("");
    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      setStatus("error");
      setError(`The contact form is not configured yet. Please email us directly at ${contactEmail}.`);
      return;
    }

    setStatus("sending");
    try {
      await emailjs.send(serviceId, templateId, {
        ...form,
        title: `Website inquiry — ${form.projectType || "New project"}`,
        time: new Date().toLocaleString(),
      }, { publicKey });
      setStatus("success");
      setForm(initialForm);
    } catch (sendError) {
      console.error("EmailJS submission failed:", sendError);
      setStatus("error");
      setError(`We couldn't send your message just now. Please try again or email us at ${contactEmail}.`);
    }
  };

  if (status === "success") {
    return (
      <div className="form-success" role="status">
        <CheckCircle2 size={36} />
        <h3>Thanks for reaching out.</h3>
        <p>Your project note is on its way. We’ll be in touch soon.</p>
        <button className="text-button" onClick={() => setStatus("idle")}>Send another message <ArrowRight size={16} /></button>
      </div>
    );
  }

  return (
    <form className="contact-form" onSubmit={submit}>
      <div className="form-grid">
        <label>Name <input name="name" autoComplete="name" value={form.name} onChange={update} placeholder="Your name" required /></label>
        <label>Company <input name="company" autoComplete="organization" value={form.company} onChange={update} placeholder="Company name" /></label>
        <label>Email <input type="email" name="email" autoComplete="email" value={form.email} onChange={update} placeholder="you@company.com" required /></label>
        <label>Phone <input type="tel" name="phone" autoComplete="tel" value={form.phone} onChange={update} placeholder="+91 00000 00000" /></label>
        <label>Project type
          <select name="projectType" value={form.projectType} onChange={update} required>
            <option value="">Select a service</option>
            {projectTypes.map((type) => <option key={type}>{type}</option>)}
          </select>
        </label>
        <label>Estimated budget
          <select name="budget" value={form.budget} onChange={update}>
            <option value="">Select a range</option>
            <option>Under ₹2 lakh</option>
            <option>₹2–5 lakh</option>
            <option>₹5–15 lakh</option>
            <option>₹15 lakh+</option>
            <option>Not sure yet</option>
          </select>
        </label>
        <label className="form-full">Key requirements <input name="requirements" value={form.requirements} onChange={update} placeholder="Any must-haves or key features?" /></label>
        <label className="form-full">Tell us about your project <textarea name="message" rows="4" value={form.message} onChange={update} placeholder="A little about what you’re looking to build..." required /></label>
      </div>
      {error && <p className="form-error" role="alert">{error}</p>}
      <div className="form-submit-row">
        <p>By submitting, you agree to be contacted about your inquiry.</p>
        <button className="button button-primary" type="submit" disabled={status === "sending"}>
          {status === "sending" ? <><LoaderCircle className="spin" size={17} /> Sending</> : <>Send inquiry <ArrowRight size={17} /></>}
        </button>
      </div>
    </form>
  );
}
