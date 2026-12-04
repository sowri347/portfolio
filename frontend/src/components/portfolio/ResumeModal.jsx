import { useEffect } from "react";
import { X, Download, Copy, Check, ExternalLink, FileText } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { RESUME, RESUME_PDF } from "@/data/resume";
import { useState } from "react";
import { toast } from "sonner";

export default function ResumeModal({ isOpen, onClose }) {
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(RESUME.contact.email);
      setCopiedEmail(true);
      toast.success("Email copied to clipboard");
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      toast.error("Could not copy email");
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl max-h-[90vh] flex flex-col rounded-2xl bg-[#0b1220] border border-white/10 shadow-2xl overflow-hidden"
          >
            {/* Modal Top Action Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 bg-surface/60 border-b border-white/10">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-lg bg-brand-primary/15 text-brand-primary">
                  <FileText size={18} />
                </div>
                <div>
                  <h3 className="text-sm sm:text-base font-bold font-heading text-white leading-none">
                    Sowrirajan M — Resume
                  </h3>
                  <p className="text-[11px] text-white/50 mt-1">
                    ATS-Ready · Updated 2026
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-white/80 transition-colors"
                >
                  {copiedEmail ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
                  <span className="hidden sm:inline">{copiedEmail ? "Copied" : "Copy Email"}</span>
                </button>

                <a
                  href={RESUME_PDF}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-white/80 transition-colors"
                >
                  <ExternalLink size={14} />
                  <span className="hidden sm:inline">Open PDF</span>
                </a>

                <a
                  href={RESUME_PDF}
                  download="Sowrirajan_M_Resume.pdf"
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-brand-primary hover:bg-brand-primary/90 text-xs font-bold text-white shadow-md shadow-brand-primary/25 transition-all"
                >
                  <Download size={14} />
                  <span>Download PDF</span>
                </a>

                <button
                  onClick={onClose}
                  aria-label="Close resume preview"
                  className="p-1.5 rounded-lg text-white/60 hover:text-white hover:bg-white/10 transition-colors ml-1"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* Paper Resume Sheet */}
            <div className="overflow-y-auto p-4 sm:p-8 bg-[#0f172a]">
              <div className="max-w-3xl mx-auto bg-white text-slate-900 rounded-xl shadow-xl p-6 sm:p-10 text-left">
                {/* Header */}
                <div className="text-center border-b border-slate-200 pb-4 mb-5">
                  <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 font-serif">
                    {RESUME.name}
                  </h1>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1.5 flex flex-wrap justify-center gap-x-2 gap-y-1">
                    <span>{RESUME.contact.location}</span>
                    <span>•</span>
                    <span>{RESUME.contact.phone}</span>
                    <span>•</span>
                    <a href={`mailto:${RESUME.contact.email}`} className="text-blue-700 hover:underline">
                      {RESUME.contact.email}
                    </a>
                    <span>•</span>
                    <a href={RESUME.contact.linkedin} target="_blank" rel="noopener noreferrer" className="text-blue-700 hover:underline">
                      LinkedIn
                    </a>
                    <span>•</span>
                    <a href={RESUME.contact.github} target="_blank" rel="noopener noreferrer" className="text-blue-700 hover:underline">
                      GitHub
                    </a>
                  </p>
                </div>

                {/* Professional Summary */}
                <section className="mb-5">
                  <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-1 mb-2">
                    Professional Summary
                  </h2>
                  <p className="text-xs sm:text-[13px] leading-relaxed text-slate-700">
                    {RESUME.summary}
                  </p>
                </section>

                {/* Technical Skills */}
                <section className="mb-5">
                  <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-1 mb-2">
                    Technical Skills
                  </h2>
                  <div className="space-y-1 text-xs sm:text-[13px] text-slate-700">
                    {RESUME.skills.map((group) => (
                      <p key={group.category}>
                        <strong className="text-slate-900">{group.category}:</strong>{" "}
                        {group.items.join(", ")}
                      </p>
                    ))}
                  </div>
                </section>

                {/* Experience */}
                <section className="mb-5">
                  <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-1 mb-2.5">
                    Experience
                  </h2>
                  <div className="space-y-4">
                    {RESUME.experience.map((exp, idx) => (
                      <div key={idx}>
                        <div className="flex flex-wrap justify-between items-baseline gap-2">
                          <h3 className="text-sm font-bold text-slate-950">{exp.company}</h3>
                          <span className="text-xs text-slate-600">{exp.location}</span>
                        </div>
                        <div className="flex flex-wrap justify-between items-baseline gap-2 text-xs italic text-slate-700 mb-1.5">
                          <span>{exp.role}</span>
                          <span>{exp.dates}</span>
                        </div>
                        <ul className="list-disc pl-5 space-y-1 text-xs sm:text-[13px] text-slate-700">
                          {exp.bullets.map((b, bIdx) => (
                            <li key={bIdx}>{b}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Projects */}
                <section className="mb-5">
                  <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-1 mb-2.5">
                    Projects
                  </h2>
                  <div className="space-y-3.5">
                    {RESUME.projects.map((proj, idx) => (
                      <div key={idx}>
                        <div className="flex flex-wrap justify-between items-baseline gap-2 mb-1">
                          <p className="text-xs sm:text-[13px] text-slate-900">
                            <strong>{proj.name}</strong>{" "}
                            <span className="text-slate-500">|</span>{" "}
                            <em className="text-slate-600">{proj.tech.join(", ")}</em>
                          </p>
                          <span className="text-xs font-medium text-slate-600">{proj.year}</span>
                        </div>
                        <ul className="list-disc pl-5 space-y-1 text-xs sm:text-[13px] text-slate-700">
                          {proj.features.map((f, fIdx) => (
                            <li key={fIdx}>{f}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Education */}
                <section className="mb-5">
                  <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-1 mb-2">
                    Education
                  </h2>
                  {RESUME.education.map((edu, idx) => (
                    <div key={idx}>
                      <div className="flex flex-wrap justify-between items-baseline gap-2">
                        <strong className="text-sm text-slate-950">{edu.institution}</strong>
                        <span className="text-xs text-slate-600">{edu.location}</span>
                      </div>
                      <div className="flex flex-wrap justify-between items-baseline gap-2 text-xs italic text-slate-700">
                        <span>{edu.degree}</span>
                        <span>{edu.dates}</span>
                      </div>
                    </div>
                  ))}
                </section>

                {/* Certifications & Languages */}
                <section>
                  <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-1 mb-2">
                    Certifications &amp; Languages
                  </h2>
                  <p className="text-xs sm:text-[13px] text-slate-700 mb-1">
                    <strong className="text-slate-900">Certifications:</strong>{" "}
                    {RESUME.certifications
                      .map((c) =>
                        c.issuer && ["IBM", "Oracle"].includes(c.issuer)
                          ? `${c.name} (${c.issuer})`
                          : c.name
                      )
                      .join(" | ")}
                  </p>
                  <p className="text-xs sm:text-[13px] text-slate-700">
                    <strong className="text-slate-900">Languages:</strong>{" "}
                    {RESUME.languages.map((l) => l.name).join(" | ")}
                  </p>
                </section>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
