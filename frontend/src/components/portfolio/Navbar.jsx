import { useState, useEffect } from "react";
import { Menu, X, FileText, Command } from "lucide-react";
import { NAV_LINKS } from "@/data/resume";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar({ onOpenResume, onOpenPalette }) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(
        docHeight > 0 ? Math.min(100, (window.scrollY / docHeight) * 100) : 0
      );

      const sections = NAV_LINKS.map((link) => document.getElementById(link.id));
      const scrollPosition = window.scrollY + 220;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(NAV_LINKS[i].id);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "py-3.5 bg-bg/85 backdrop-blur-md border-b border-white/5 shadow-lg shadow-black/15"
          : "py-5 bg-transparent"
      }`}
    >
      {/* Top Scroll Progress Bar */}
      <div
        className="absolute top-0 left-0 h-[2px] bg-gradient-to-r from-brand-primary via-brand-secondary to-brand-accent transition-[width] duration-150"
        style={{ width: `${scrollProgress}%` }}
      />

      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between gap-4">
        {/* Logo */}
        <button
          onClick={() => scrollTo("home")}
          className="flex items-center gap-2.5 text-left focus:outline-none shrink-0"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-primary to-brand-secondary flex items-center justify-center font-bold text-white text-base tracking-tight shadow-md shadow-brand-primary/25 shrink-0">
            SM
          </div>
          <span className="text-xl font-bold tracking-tight text-white font-heading">
            Sowrirajan<span className="text-brand-accent">.</span>
          </span>
        </button>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-6">
          <ul className="flex items-center gap-5">
            {NAV_LINKS.map((link) => (
              <li key={link.id}>
                <button
                  onClick={() => scrollTo(link.id)}
                  className={`text-sm font-medium tracking-wide transition-colors hover:text-brand-primary ${
                    activeSection === link.id
                      ? "text-brand-primary font-semibold"
                      : "text-white/70"
                  }`}
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2.5 pl-2 border-l border-white/10">
            <button
              onClick={onOpenPalette}
              title="Open Quick Command Palette (Ctrl+K)"
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-mono font-medium rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-white/70 hover:text-white transition-all"
            >
              <Command size={13} />
              <span>K</span>
            </button>

            <button
              onClick={onOpenResume}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-white transition-all"
            >
              <FileText size={14} className="text-brand-accent" />
              <span>Resume</span>
            </button>

            <button
              onClick={() => scrollTo("contact")}
              className="flex items-center gap-2 px-5 py-2 text-sm font-bold rounded-full bg-brand-primary hover:bg-brand-primary/90 text-white transition-all shadow-md shadow-brand-primary/25 hover:scale-105"
            >
              <span>Let's talk</span>
            </button>
          </div>
        </nav>

        {/* Mobile Actions */}
        <div className="flex lg:hidden items-center gap-2">
          <button
            onClick={onOpenResume}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-full bg-white/5 border border-white/10 text-white"
          >
            <FileText size={13} className="text-brand-accent" />
            <span>Resume</span>
          </button>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 text-white/80 hover:text-white transition-colors"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full left-0 right-0 bg-bg/95 backdrop-blur-xl border-b border-white/10 shadow-xl lg:hidden overflow-hidden"
          >
            <nav className="flex flex-col p-6 gap-5">
              <ul className="grid grid-cols-2 gap-3">
                {NAV_LINKS.map((link) => (
                  <li key={link.id}>
                    <button
                      onClick={() => scrollTo(link.id)}
                      className={`text-base font-medium text-left w-full py-1.5 transition-colors ${
                        activeSection === link.id
                          ? "text-brand-primary font-bold"
                          : "text-white/75"
                      }`}
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>

              <div className="flex gap-3 pt-2 border-t border-white/10">
                <button
                  onClick={() => {
                    setIsOpen(false);
                    onOpenResume();
                  }}
                  className="flex items-center justify-center gap-2 flex-1 py-3 text-sm font-semibold rounded-xl bg-white/5 border border-white/10 text-white"
                >
                  <FileText size={15} className="text-brand-accent" />
                  <span>Preview Resume</span>
                </button>
                <button
                  onClick={() => scrollTo("contact")}
                  className="flex items-center justify-center gap-2 flex-1 py-3 text-sm font-bold rounded-xl bg-brand-primary text-white shadow-md shadow-brand-primary/25"
                >
                  <span>Let's talk</span>
                </button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
