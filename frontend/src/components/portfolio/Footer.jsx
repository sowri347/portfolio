import { RESUME, RESUME_PDF } from "@/data/resume";
import { Github, Linkedin, Mail, FileText, Download } from "lucide-react";

export default function Footer({ onOpenResume }) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 border-t border-white/5 bg-surface/10 relative z-10">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Logo and tagline */}
        <div className="text-center md:text-left">
          <p className="text-lg font-bold tracking-tight text-white/95 font-heading">
            Sowrirajan<span className="text-brand-accent">.</span>M
          </p>
          <p className="text-xs text-white/45 mt-1">{RESUME.title}</p>
        </div>

        {/* Quick Resume Actions */}
        <div className="flex items-center gap-3">
          <button
            onClick={onOpenResume}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-white/80 hover:text-white transition-colors"
          >
            <FileText size={13} className="text-brand-accent" />
            <span>View Resume</span>
          </button>
          <a
            href={RESUME_PDF}
            download="Sowrirajan_M_Resume.pdf"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-brand-primary/15 hover:bg-brand-primary/25 border border-brand-primary/30 text-xs font-semibold text-brand-primary transition-colors"
          >
            <Download size={13} />
            <span>Download PDF</span>
          </a>
        </div>

        {/* Social Icons + Copyright */}
        <div className="flex flex-col sm:flex-row items-center gap-4">
          <div className="flex items-center gap-4">
            <a
              href={RESUME.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/45 hover:text-white transition-colors"
              aria-label="GitHub"
            >
              <Github size={18} />
            </a>
            <a
              href={RESUME.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/45 hover:text-white transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin size={18} />
            </a>
            <a
              href={`mailto:${RESUME.contact.email}`}
              className="text-white/45 hover:text-white transition-colors"
              aria-label="Email"
            >
              <Mail size={18} />
            </a>
          </div>
          <span className="text-xs text-white/40">
            &copy; {currentYear} {RESUME.name}. All rights reserved.
          </span>
        </div>
      </div>
    </footer>
  );
}
