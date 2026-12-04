import { useEffect, useState } from "react";
import {
  Github,
  Linkedin,
  Mail,
  MapPin,
  Download,
  FileText,
  Terminal,
  Sparkles,
} from "lucide-react";
import { RESUME, RESUME_PDF, PROFILE_PHOTO } from "@/data/resume";
import { motion } from "framer-motion";

const roles = RESUME.roles;

export default function Hero({ onOpenResume }) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentFullRole = roles[roleIndex];
    let timer;

    if (!isDeleting && displayText === currentFullRole) {
      timer = setTimeout(() => setIsDeleting(true), 1900);
    } else if (isDeleting && displayText === "") {
      timer = setTimeout(() => {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
      }, 250);
    } else {
      const nextText = isDeleting
        ? currentFullRole.substring(0, displayText.length - 1)
        : currentFullRole.substring(0, displayText.length + 1);
      timer = setTimeout(() => setDisplayText(nextText), isDeleting ? 36 : 72);
    }

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, roleIndex]);

  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-28 pb-20 overflow-hidden px-6"
    >
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        {/* Left Intro Text Column */}
        <div className="lg:col-span-7 flex flex-col items-start text-left">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-primary/10 border border-brand-primary/25 text-brand-primary text-xs font-semibold uppercase tracking-wider mb-6"
          >
            <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            Open to Full-Time Entry-Level Roles
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight mb-3 font-heading leading-[1.08]"
          >
            Hi, I'm{" "}
            <span className="text-gradient-animated">{RESUME.name}</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="min-h-[3.2rem] mb-5 flex items-center"
          >
            <p className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white font-heading">
              <span className="typing-caret">{displayText}</span>
            </p>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-white/65 text-base sm:text-lg max-w-2xl leading-relaxed mb-6"
          >
            {RESUME.summary}
          </motion.p>

          {/* Target Role Pills */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.35 }}
            className="flex flex-wrap gap-2 mb-8"
          >
            {RESUME.targetRoles.map((role) => (
              <span
                key={role}
                className="px-3 py-1 rounded-lg bg-white/[0.04] border border-white/10 text-xs font-mono text-white/75"
              >
                {role}
              </span>
            ))}
          </motion.div>

          {/* Primary Actions */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-wrap items-center gap-3.5"
          >
            <button
              onClick={onOpenResume}
              className="flex items-center gap-2 px-6 py-3 rounded-full bg-brand-primary hover:bg-brand-primary/90 text-white font-bold transition-all shadow-lg shadow-brand-primary/25 hover:scale-[1.03]"
            >
              <FileText size={16} />
              <span>View Resume</span>
            </button>

            <a
              href={RESUME_PDF}
              download="Sowrirajan_M_Resume.pdf"
              className="flex items-center gap-2 px-6 py-3 rounded-full bg-white/5 hover:bg-white/10 border border-white/15 text-white font-bold transition-all hover:scale-[1.03]"
            >
              <Download size={16} className="text-brand-accent" />
              <span>Download PDF</span>
            </a>

            <button
              onClick={scrollToContact}
              className="flex items-center gap-2 px-5 py-3 rounded-full bg-transparent hover:bg-white/5 border border-white/10 text-white/85 hover:text-white font-semibold transition-all"
            >
              <Mail size={16} />
              <span>Contact Me</span>
            </button>
          </motion.div>

          {/* Social Links Row + Location */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="flex flex-wrap items-center gap-6 mt-8"
          >
            <div className="flex items-center gap-3">
              <a
                href={RESUME.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-white/70 hover:text-white transition-all hover:scale-105"
                aria-label="GitHub Profile"
              >
                <Github size={18} />
              </a>
              <a
                href={RESUME.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-white/70 hover:text-white transition-all hover:scale-105"
                aria-label="LinkedIn Profile"
              >
                <Linkedin size={18} />
              </a>
              <a
                href={`mailto:${RESUME.contact.email}`}
                className="p-3 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-white/70 hover:text-white transition-all hover:scale-105"
                aria-label="Send Email"
              >
                <Mail size={18} />
              </a>
            </div>

            <div className="flex items-center gap-2 text-white/55 text-sm font-semibold">
              <MapPin size={16} className="text-brand-primary" />
              <span>{RESUME.contact.location}</span>
            </div>
          </motion.div>
        </div>

        {/* Right Photo & Signature Engineering Card Column */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center gap-5">
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, type: "spring" }}
            className="relative"
          >
            {/* Ambient Backlight Glow */}
            <div className="absolute -inset-4 bg-gradient-to-tr from-brand-primary/30 via-brand-secondary/20 to-brand-accent/25 rounded-[2.5rem] blur-2xl opacity-55" />

            {/* Main Picture Frame */}
            <div className="relative p-1 bg-gradient-to-tr from-brand-primary/35 via-white/15 to-brand-accent/35 rounded-[2rem] overflow-hidden shadow-2xl">
              <div className="bg-bg rounded-[1.9rem] overflow-hidden">
                <img
                  src={PROFILE_PHOTO}
                  alt={RESUME.name}
                  className="w-64 h-64 sm:w-80 sm:h-80 object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                  loading="eager"
                />
              </div>
            </div>

            {/* Top-left Status Badge */}
            <div className="absolute -top-3 -left-3 px-3.5 py-1.5 rounded-full bg-[#0f172a]/95 border border-white/15 backdrop-blur-md text-[11px] font-bold flex items-center gap-2 shadow-xl">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-white/90">Available for hire</span>
            </div>

            {/* Bottom-right Tech Stack Pill */}
            <div className="absolute -bottom-3 -right-3 px-4 py-1.5 rounded-full bg-[#0f172a]/95 border border-brand-primary/30 backdrop-blur-md text-[11px] font-mono font-semibold flex items-center gap-2 shadow-xl">
              <Sparkles size={12} className="text-brand-accent" />
              <span className="text-brand-primary">Python</span>
              <span className="text-white/30">·</span>
              <span className="text-brand-accent">Java</span>
              <span className="text-white/30">·</span>
              <span className="text-white/85">AI / QA</span>
            </div>
          </motion.div>

          {/* Compact Developer Spec Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="w-full max-w-sm rounded-2xl bg-surface/45 border border-white/10 backdrop-blur-md p-4 shadow-xl text-left card-sheen"
          >
            <div className="flex items-center justify-between pb-2.5 mb-2.5 border-b border-white/10">
              <div className="flex items-center gap-2 text-xs font-mono text-white/70">
                <Terminal size={13} className="text-brand-accent" />
                <span>engineer.profile</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-rose-400/80" />
                <span className="w-2 h-2 rounded-full bg-amber-400/80" />
                <span className="w-2 h-2 rounded-full bg-emerald-400/80" />
              </div>
            </div>
            <div className="font-mono text-[11px] leading-relaxed space-y-1 text-white/75">
              <p>
                <span className="text-brand-accent">backend:</span>{" "}
                <span className="text-white/90">Spring Boot · FastAPI · Node.js</span>
              </p>
              <p>
                <span className="text-brand-accent">ai_rag:</span>{" "}
                <span className="text-white/90">LangChain · ChromaDB · OpenAI</span>
              </p>
              <p>
                <span className="text-brand-accent">quality:</span>{" "}
                <span className="text-white/90">API Testing · Automation · Docker</span>
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Down Indicator */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.5 }}
        className="hidden sm:flex absolute bottom-6 left-1/2 -translate-x-1/2 flex-col items-center gap-2 cursor-pointer z-20"
        onClick={() =>
          document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })
        }
      >
        <span className="text-[10px] text-white/40 uppercase tracking-widest font-bold">
          Scroll Down
        </span>
        <div className="w-5 h-9 rounded-full border border-white/20 flex justify-center p-1">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="w-1 h-1.5 rounded-full bg-brand-primary"
          />
        </div>
      </motion.div>
    </section>
  );
}
