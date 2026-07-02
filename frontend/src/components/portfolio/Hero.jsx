import { useEffect, useState } from "react";
import { Github, Linkedin, Mail, MapPin, Download } from "lucide-react";
import { RESUME, RESUME_PDF, PROFILE_PHOTO } from "@/data/resume";
import { motion } from "framer-motion";

const roles = [
  "Associate Software Developer",
  "Software Engineer",
  "Backend Developer",
  "Python & FastAPI Developer",
];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(100);

  useEffect(() => {
    let timer;
    const currentFullRole = roles[roleIndex];

    const handleTyping = () => {
      if (!isDeleting) {
        setDisplayText(currentFullRole.substring(0, displayText.length + 1));
        if (displayText === currentFullRole) {
          timer = setTimeout(() => setIsDeleting(true), 2000); // Wait before deleting
          return;
        }
      } else {
        setDisplayText(currentFullRole.substring(0, displayText.length - 1));
        if (displayText === "") {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % roles.length);
          return;
        }
      }

      setTypingSpeed(isDeleting ? 40 : 80);
      timer = setTimeout(handleTyping, typingSpeed);
    };

    timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [displayText, isDeleting, roleIndex, typingSpeed]);

  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden px-6"
    >
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 md:grid-cols-12 gap-12 items-center relative z-10">

        {/* Left Intro Text Column */}
        <div className="md:col-span-7 flex flex-col items-start text-left">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-primary/10 border border-brand-primary/20 text-brand-primary text-xs font-semibold uppercase tracking-wider mb-6"
          >
            <span className="flex h-2 w-2 rounded-full bg-brand-primary animate-pulse" />
            Open to Opportunities
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight mb-2 font-heading"
          >
            Hi, I'm <span className="text-brand-primary">{RESUME.name}</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-12 mb-6"
          >
            <p className="text-3xl sm:text-4xl font-bold tracking-tight text-white font-heading">
              <span className="typing-caret">{displayText}</span>
            </p>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-white/60 text-base sm:text-lg max-w-xl leading-relaxed mb-8"
          >
            {RESUME.summary}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-wrap items-center gap-4"
          >
            <a
              href={RESUME_PDF}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-3 rounded-full bg-brand-primary hover:bg-brand-primary/95 text-white font-bold transition-all shadow-lg shadow-brand-primary/25 hover:scale-105"
            >
              <Download size={16} />
              <span>Download Resume</span>
            </a>
            <button
              onClick={scrollToContact}
              className="flex items-center gap-2 px-6 py-3 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-white font-bold transition-all hover:scale-105"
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

            <div className="flex items-center gap-2 text-white/50 text-sm font-semibold">
              <MapPin size={16} className="text-brand-primary" />
              <span>{RESUME.contact.location}</span>
            </div>
          </motion.div>
        </div>

        {/* Right Photo Column */}
        <div className="md:col-span-5 flex justify-center items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, type: "spring" }}
            className="relative"
          >
            {/* Ambient Backlight Glow */}
            <div className="absolute -inset-4 bg-brand-primary/25 rounded-[2.5rem] blur-2xl opacity-40" />

            {/* Main Picture Frame */}
            <div className="relative p-1 bg-gradient-to-tr from-white/10 to-white/5 rounded-[2rem] overflow-hidden shadow-2xl">
              <div className="bg-bg rounded-[1.9rem] overflow-hidden">
                <img
                  src={PROFILE_PHOTO}
                  alt={RESUME.name}
                  className="w-72 h-72 sm:w-85 sm:h-85 object-cover object-center transition-all duration-700 hover:scale-102"
                  loading="eager"
                />
              </div>
            </div>

            {/* "Available for hire" status badge */}
            <div className="absolute -top-3 -left-3 px-3 py-1.5 rounded-full bg-[#0f172a]/90 border border-white/10 backdrop-blur-md text-[10px] font-bold flex items-center gap-1.5 shadow-lg">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-white/80">Available for hire</span>
            </div>

            {/* Bottom Tech Stack Tags Badge */}
            <div className="absolute -bottom-3 -right-3 px-3.5 py-1.5 rounded-full bg-[#0f172a]/95 border border-white/10 backdrop-blur-md text-[10px] font-bold flex items-center gap-1.5 shadow-lg">
              <span className="text-brand-primary">python</span>
              <span className="text-white/30">•</span>
              <span className="text-brand-primary">fastapi</span>
              <span className="text-white/30">|</span>
              <span className="text-white/70">AI / RAG</span>
            </div>
          </motion.div>
        </div>

      </div>

      {/* Scroll Down Indicator */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.5 }}
        className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer z-20"
        onClick={() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })}
      >
        <span className="text-[10px] text-white/40 uppercase tracking-widest font-bold">
          Scroll Down
        </span>
        <div className="w-5 h-9 rounded-full border border-white/20 flex justify-center p-1">
          <motion.div
            animate={{
              y: [0, 12, 0],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="w-1 h-1.5 rounded-full bg-brand-primary"
          />
        </div>
      </motion.div>
    </section>
  );
}
