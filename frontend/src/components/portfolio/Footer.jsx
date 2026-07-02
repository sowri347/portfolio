import { RESUME } from "@/data/resume";
import { Github, Linkedin, Mail } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 border-t border-white/5 bg-surface/10 relative z-10">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Logo and tagline */}
        <div className="text-center md:text-left">
          <p className="text-lg font-bold tracking-tight text-white/90 font-heading">
            Sowrirajan<span className="text-brand-accent">.</span>M
          </p>
          <p className="text-xs text-white/40 mt-1">
            Associate Software Engineer
          </p>
        </div>

        {/* Copyright */}
        <div className="text-center text-xs text-white/40 md:order-last">
          &copy; {currentYear} Sowrirajan M. All rights reserved.
        </div>

        {/* Social Icons */}
        <div className="flex items-center gap-4">
          <a
            href={RESUME.contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-white/40 hover:text-white transition-colors"
            aria-label="GitHub"
          >
            <Github size={18} />
          </a>
          <a
            href={RESUME.contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-white/40 hover:text-white transition-colors"
            aria-label="LinkedIn"
          >
            <Linkedin size={18} />
          </a>
          <a
            href={`mailto:${RESUME.contact.email}`}
            className="text-white/40 hover:text-white transition-colors"
            aria-label="Email"
          >
            <Mail size={18} />
          </a>
        </div>

      </div>
    </footer>
  );
}
