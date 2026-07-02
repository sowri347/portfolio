import { useState, useEffect } from "react";
import { Menu, X, Download } from "lucide-react";
import { NAV_LINKS, RESUME_PDF } from "@/data/resume";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      // Simple active section detection
      const sections = NAV_LINKS.map(link => document.getElementById(link.id));
      const scrollPosition = window.scrollY + 200;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(NAV_LINKS[i].id);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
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
          ? "py-4 bg-bg/85 backdrop-blur-md border-b border-white/5 shadow-lg shadow-black/10"
          : "py-6 bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <button
          onClick={() => scrollTo("home")}
          className="flex items-center gap-2.5 text-left focus:outline-none"
        >
          <div className="w-10 h-10 rounded-xl bg-brand-primary flex items-center justify-center font-bold text-white text-base tracking-tight shadow-md shadow-brand-primary/20 shrink-0">
            SM
          </div>
          <span className="text-xl font-bold tracking-tight text-white font-heading">
            Sowrirajan<span className="text-brand-accent">.</span>
          </span>
        </button>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          <ul className="flex items-center gap-6">
            {NAV_LINKS.map((link) => (
              <li key={link.id}>
                <button
                  onClick={() => scrollTo(link.id)}
                  className={`text-sm font-medium tracking-wide transition-colors hover:text-brand-primary ${
                    activeSection === link.id ? "text-brand-primary font-semibold" : "text-white/70"
                  }`}
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>

          <button
            onClick={() => scrollTo("contact")}
            className="flex items-center gap-2 px-5 py-2.5 text-sm font-bold rounded-full bg-brand-primary hover:bg-brand-primary/95 text-white transition-all shadow-md shadow-brand-primary/25 hover:scale-105"
          >
            <span>Let's talk</span>
          </button>
        </nav>

        {/* Mobile Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 text-white/80 hover:text-white transition-colors"
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full left-0 right-0 bg-bg border-b border-white/10 shadow-xl md:hidden overflow-hidden"
          >
            <nav className="flex flex-col p-6 gap-6">
              <ul className="flex flex-col gap-4">
                {NAV_LINKS.map((link) => (
                  <li key={link.id}>
                    <button
                      onClick={() => scrollTo(link.id)}
                      className={`text-lg font-medium text-left w-full transition-colors ${
                        activeSection === link.id ? "text-brand-primary font-bold" : "text-white/70"
                      }`}
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>

              <button
                onClick={() => scrollTo("contact")}
                className="flex items-center justify-center gap-2 w-full py-3.5 text-sm font-bold rounded-xl bg-brand-primary hover:bg-brand-primary/95 text-white transition-all shadow-md shadow-brand-primary/25"
              >
                <span>Let's talk</span>
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
