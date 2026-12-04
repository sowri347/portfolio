import { useState } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Loader2,
  Github,
  Linkedin,
  Copy,
  Check,
  ExternalLink,
} from "lucide-react";
import { RESUME } from "@/data/resume";
import { toast } from "sonner";
import axios from "axios";
import { motion } from "framer-motion";

const BACKEND_URL =
  process.env.REACT_APP_BACKEND_URL ||
  "https://career-preview-1.preview.emergentagent.com";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [fallbackMailto, setFallbackMailto] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (fallbackMailto) setFallbackMailto(null);
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(RESUME.contact.email);
      setCopiedEmail(true);
      toast.success("Email copied to clipboard");
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      toast.error("Could not copy email");
    }
  };

  const buildMailtoLink = () => {
    const subject = encodeURIComponent(
      formData.subject.trim() || `Portfolio Inquiry from ${formData.name}`
    );
    const body = encodeURIComponent(
      `Hi Sowrirajan,\n\n${formData.message}\n\nBest regards,\n${formData.name}\n(${formData.email})`
    );
    return `mailto:${RESUME.contact.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      toast.error("Please fill in all required fields.");
      return;
    }

    setIsSubmitting(true);
    setFallbackMailto(null);
    try {
      const response = await axios.post(`${BACKEND_URL}/api/contact`, formData, {
        timeout: 8000,
      });
      if (response.data?.status === "success") {
        toast.success(response.data.message || "Message sent successfully!");
        setFormData({ name: "", email: "", subject: "", message: "" });
      } else {
        setFallbackMailto(buildMailtoLink());
        toast.error("Could not send via API. Use the direct email option below.");
      }
    } catch (error) {
      console.error("Submission error:", error);
      setFallbackMailto(buildMailtoLink());
      const errorMsg =
        error.response?.data?.detail ||
        "Email service is offline right now. Click below to send directly via your email app.";
      toast.error(errorMsg);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 px-6 relative">
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-xs font-semibold uppercase tracking-widest text-brand-primary mb-3"
          >
            Contact
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-3xl sm:text-4xl font-extrabold tracking-tight font-heading text-white mb-2"
          >
            Let's talk!
          </motion.h3>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-white/60 text-sm mb-4"
          >
            Reach out for Software Developer, Python, Java, Data Engineering, or QA roles.
          </motion.p>
          <div className="w-12 h-1 bg-brand-primary mx-auto mt-2 rounded-full" />
        </div>

        {/* Form and info container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Info Cards (5 Columns) */}
          <div className="lg:col-span-5 flex flex-col gap-4 text-left">
            {/* Email */}
            <motion.div
              whileHover={{ y: -3 }}
              className="p-5 rounded-2xl bg-surface/40 border border-white/10 card-sheen backdrop-blur-md shadow-lg flex items-center justify-between gap-3 transition-all duration-300"
            >
              <div className="flex items-center gap-4 min-w-0">
                <div className="p-3.5 rounded-xl bg-brand-primary/15 text-brand-primary shrink-0">
                  <Mail size={20} />
                </div>
                <div className="min-w-0">
                  <p className="text-white/45 text-[10px] font-bold uppercase tracking-wider mb-0.5">
                    Email
                  </p>
                  <a
                    href={`mailto:${RESUME.contact.email}`}
                    className="text-white/90 font-medium text-sm sm:text-base hover:text-brand-primary transition-colors truncate block"
                  >
                    {RESUME.contact.email}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={copyEmail}
                aria-label="Copy email address"
                className="p-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-white/60 hover:text-white transition-colors shrink-0"
              >
                {copiedEmail ? (
                  <Check size={15} className="text-emerald-400" />
                ) : (
                  <Copy size={15} />
                )}
              </button>
            </motion.div>

            {/* Phone */}
            <motion.div
              whileHover={{ y: -3 }}
              className="p-5 rounded-2xl bg-surface/40 border border-white/10 card-sheen backdrop-blur-md shadow-lg flex items-center gap-4 transition-all duration-300"
            >
              <div className="p-3.5 rounded-xl bg-brand-primary/15 text-brand-primary shrink-0">
                <Phone size={20} />
              </div>
              <div>
                <p className="text-white/45 text-[10px] font-bold uppercase tracking-wider mb-0.5">
                  Phone
                </p>
                <a
                  href={`tel:${RESUME.contact.phone}`}
                  className="text-white/90 font-medium text-sm sm:text-base hover:text-brand-primary transition-colors"
                >
                  {RESUME.contact.phone}
                </a>
              </div>
            </motion.div>

            {/* LinkedIn */}
            <motion.div
              whileHover={{ y: -3 }}
              className="p-5 rounded-2xl bg-surface/40 border border-white/10 card-sheen backdrop-blur-md shadow-lg flex items-center gap-4 transition-all duration-300"
            >
              <div className="p-3.5 rounded-xl bg-brand-primary/15 text-brand-primary shrink-0">
                <Linkedin size={20} />
              </div>
              <div>
                <p className="text-white/45 text-[10px] font-bold uppercase tracking-wider mb-0.5">
                  LinkedIn
                </p>
                <a
                  href={RESUME.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/90 font-medium text-xs sm:text-sm hover:text-brand-primary transition-colors"
                >
                  {RESUME.contact.linkedinLabel}
                </a>
              </div>
            </motion.div>

            {/* GitHub */}
            <motion.div
              whileHover={{ y: -3 }}
              className="p-5 rounded-2xl bg-surface/40 border border-white/10 card-sheen backdrop-blur-md shadow-lg flex items-center gap-4 transition-all duration-300"
            >
              <div className="p-3.5 rounded-xl bg-brand-primary/15 text-brand-primary shrink-0">
                <Github size={20} />
              </div>
              <div>
                <p className="text-white/45 text-[10px] font-bold uppercase tracking-wider mb-0.5">
                  GitHub
                </p>
                <a
                  href={RESUME.contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/90 font-medium text-xs sm:text-sm hover:text-brand-primary transition-colors"
                >
                  {RESUME.contact.githubLabel}
                </a>
              </div>
            </motion.div>

            {/* Location */}
            <motion.div
              whileHover={{ y: -3 }}
              className="p-5 rounded-2xl bg-surface/40 border border-white/10 card-sheen backdrop-blur-md shadow-lg flex items-center gap-4 transition-all duration-300"
            >
              <div className="p-3.5 rounded-xl bg-brand-primary/15 text-brand-primary shrink-0">
                <MapPin size={20} />
              </div>
              <div>
                <p className="text-white/45 text-[10px] font-bold uppercase tracking-wider mb-0.5">
                  Location
                </p>
                <p className="text-white/90 font-medium text-sm sm:text-base">
                  {RESUME.contact.location}
                </p>
              </div>
            </motion.div>
          </div>

          {/* Form Card (7 Columns) */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7 p-8 rounded-2xl bg-surface/40 border border-white/10 card-sheen backdrop-blur-md shadow-xl text-left"
          >
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="name"
                    className="text-xs font-semibold uppercase tracking-wider text-white/55"
                  >
                    Name <span className="text-brand-accent">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    className="px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/25 focus:border-brand-primary focus:bg-white/10 transition-all outline-none"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="email"
                    className="text-xs font-semibold uppercase tracking-wider text-white/55"
                  >
                    Email <span className="text-brand-accent">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/25 focus:border-brand-primary focus:bg-white/10 transition-all outline-none"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label
                  htmlFor="subject"
                  className="text-xs font-semibold uppercase tracking-wider text-white/55"
                >
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Role opportunity or project inquiry"
                  className="px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/25 focus:border-brand-primary focus:bg-white/10 transition-all outline-none"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label
                  htmlFor="message"
                  className="text-xs font-semibold uppercase tracking-wider text-white/55"
                >
                  Message <span className="text-brand-accent">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about the role or the project..."
                  className="px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/25 focus:border-brand-primary focus:bg-white/10 transition-all outline-none resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="flex items-center justify-center gap-2 w-full py-4 rounded-full bg-brand-primary hover:bg-brand-primary/90 text-white font-bold transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-md shadow-brand-primary/25 hover:scale-[1.01]"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    <span>Sending Message...</span>
                  </>
                ) : (
                  <>
                    <Send size={16} />
                    <span>Send Message</span>
                  </>
                )}
              </button>

              {fallbackMailto && (
                <a
                  href={fallbackMailto}
                  className="flex items-center justify-center gap-2 w-full py-3 rounded-full bg-white/5 hover:bg-white/10 border border-brand-accent/40 text-brand-accent text-sm font-semibold transition-colors"
                >
                  <ExternalLink size={15} />
                  <span>Open Pre-filled Email in Your Mail App</span>
                </a>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
