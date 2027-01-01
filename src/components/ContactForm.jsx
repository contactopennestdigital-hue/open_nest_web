import { useState } from "react";
import { ArrowRight, CheckCircle2, LoaderCircle } from "lucide-react";
import { trackAnalyticsEvent } from "../analytics.js";
import { projectTypes } from "../data/site.js";
import { submitWebsiteInquiry } from "../firebase.js";

const initialForm = {
  name: "",
  company: "",
  email: "",
  phone: "",
  projectType: "",
  budget: "",
  requirements: "",
  message: "",
  website: "",
};
const contactEmail = import.meta.env.VITE_CONTACT_EMAIL || "contact@opennestdigitalsolutions.com";

export default function ContactForm() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");

  const update = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({
      ...current,
      [name]: name === "phone" ? value.replace(/\D/g, "").slice(0, 10) : value,
    }));
  };

  const submit = async (event) => {
    event.preventDefault();
    setError("");
    if (form.website) {
      setStatus("error");
      setError("We could not accept this submission. Please try again.");
      return;
    }
    if (!form.email.trim() && !form.phone.trim()) {
      setStatus("error");
      setError("Please provide an email address or phone number so we can reach you.");
      return;
    }
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setStatus("error");
      setError("Please enter a valid email address.");
      return;
    }
    if (form.phone.trim()) {
      const digits = form.phone.replace(/\D/g, "").replace(/^91/, "");
      if (!/^\d{10}$/.test(digits)) {
        setStatus("error");
        setError("Please enter exactly 10 digits for the mobile number.");
        return;
      }
    }
    if (form.message.trim().length < 10) {
      setStatus("error");
      setError("Please add a little more detail about your project.");
      return;
    }
    setStatus("sending");
    try {
      await submitWebsiteInquiry(form);
      trackAnalyticsEvent("generate_lead", { form_name: "contact" });
      setStatus("success");
      setForm(initialForm);
    } catch (submitError) {
      console.error("Contact inquiry submission failed:", submitError);
      setStatus("error");
      setError(`We couldn't save your request just now. Please try again or email us at ${contactEmail}.`);
    }
  };

  if (status === "success") {
    return (
      <div className="form-success" role="status">
        <CheckCircle2 size={36} />
        <h3>Thanks for reaching out.</h3>
        <p>Your inquiry has been received and saved. We’ll be in touch soon.</p>
        <button className="text-button" onClick={() => setStatus("idle")}>Send another message <ArrowRight size={16} /></button>
      </div>
    );
  }

  return (
    <form className="contact-form" onSubmit={submit}>
      <input
        className="honeypot"
        name="website"
        tabIndex="-1"
        autoComplete="off"
        value={form.website}
        onChange={update}
        aria-hidden="true"
      />
      <div className="form-grid">
        <label>Name <input name="name" autoComplete="name" value={form.name} onChange={update} placeholder="Your name" required /></label>
        <label>Company <input name="company" autoComplete="organization" value={form.company} onChange={update} placeholder="Company name" /></label>
        <label>Email <input type="email" name="email" autoComplete="email" value={form.email} onChange={update} placeholder="you@company.com" /></label>
        <label>Mobile number
          <div className="phone-input">
            <span>+91</span>
            <input type="tel" name="phone" autoComplete="tel" value={form.phone} onChange={update} placeholder="00000 00000" inputMode="numeric" maxLength="12" pattern="[0-9 ]{10,12}" />
          </div>
        </label>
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
        <p>We use your details to respond to this inquiry. See our <a href="/privacy-policy/">Privacy Policy</a>.</p>
        <button className="button button-primary" type="submit" disabled={status === "sending"}>
          {status === "sending" ? <><LoaderCircle className="spin" size={17} /> Sending</> : <>Send inquiry <ArrowRight size={17} /></>}
        </button>
      </div>
    </form>
  );
}
