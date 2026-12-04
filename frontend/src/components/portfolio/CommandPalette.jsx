import { useEffect, useMemo, useState } from "react";
import {
  Search,
  FileText,
  Download,
  Mail,
  Github,
  Linkedin,
  CornerDownLeft,
  Compass,
  Sparkles,
  Copy,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { NAV_LINKS, RESUME, RESUME_PDF } from "@/data/resume";
import { toast } from "sonner";

export default function CommandPalette({ isOpen, onClose, onOpenResume }) {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);

  const actions = useMemo(() => {
    const navItems = NAV_LINKS.map((link) => ({
      id: `nav-${link.id}`,
      group: "Navigate",
      label: `Go to ${link.label}`,
      hint: `#${link.id}`,
      icon: Compass,
      perform: () => {
        onClose();
        document.getElementById(link.id)?.scrollIntoView({ behavior: "smooth" });
      },
    }));

    const quickActions = [
      {
        id: "act-resume-preview",
        group: "Resume & Actions",
        label: "Preview Interactive Resume",
        hint: "ATS Sheet",
        icon: FileText,
        perform: () => {
          onClose();
          onOpenResume();
        },
      },
      {
        id: "act-resume-download",
        group: "Resume & Actions",
        label: "Download Resume PDF",
        hint: "Sowrirajan_M_Resume.pdf",
        icon: Download,
        perform: () => {
          onClose();
          const a = document.createElement("a");
          a.href = RESUME_PDF;
          a.download = "Sowrirajan_M_Resume.pdf";
          a.click();
        },
      },
      {
        id: "act-copy-email",
        group: "Resume & Actions",
        label: `Copy Email (${RESUME.contact.email})`,
        hint: "Clipboard",
        icon: Copy,
        perform: async () => {
          try {
            await navigator.clipboard.writeText(RESUME.contact.email);
            toast.success("Email copied to clipboard");
          } catch {
            toast.error("Unable to copy email");
          }
          onClose();
        },
      },
      {
        id: "act-github",
        group: "Links",
        label: "Open GitHub Profile",
        hint: RESUME.contact.githubLabel,
        icon: Github,
        perform: () => {
          window.open(RESUME.contact.github, "_blank", "noopener,noreferrer");
          onClose();
        },
      },
      {
        id: "act-linkedin",
        group: "Links",
        label: "Open LinkedIn Profile",
        hint: RESUME.contact.linkedinLabel,
        icon: Linkedin,
        perform: () => {
          window.open(RESUME.contact.linkedin, "_blank", "noopener,noreferrer");
          onClose();
        },
      },
      {
        id: "act-mailto",
        group: "Links",
        label: "Send Direct Email",
        hint: RESUME.contact.email,
        icon: Mail,
        perform: () => {
          window.location.href = `mailto:${RESUME.contact.email}`;
          onClose();
        },
      },
    ];

    return [...quickActions, ...navItems];
  }, [onClose, onOpenResume]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    );
  }, [actions, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === "Enter" && filtered[activeIndex]) {
        e.preventDefault();
        filtered[activeIndex].perform();
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, filtered, activeIndex, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[110] flex items-start justify-center pt-[14vh] px-4 bg-black/70 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -10 }}
            transition={{ duration: 0.16 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl rounded-2xl bg-[#0f172a] border border-white/15 shadow-2xl overflow-hidden"
          >
            {/* Search Input */}
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/10 bg-surface/40">
              <Search size={18} className="text-brand-primary shrink-0" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to section, preview resume, copy email..."
                className="w-full bg-transparent text-sm text-white placeholder-white/40 focus:outline-none"
              />
              <kbd className="px-2 py-0.5 text-[10px] font-mono rounded bg-white/10 text-white/60 border border-white/10">
                ESC
              </kbd>
            </div>

            {/* Results */}
            <div className="max-h-80 overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <div className="py-10 text-center text-sm text-white/45">
                  No matching commands found.
                </div>
              ) : (
                filtered.map((item, idx) => {
                  const Icon = item.icon;
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={item.id}
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={item.perform}
                      className={`w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl text-left transition-colors ${
                        isActive
                          ? "bg-brand-primary/20 text-white border border-brand-primary/30"
                          : "text-white/75 hover:bg-white/5 border border-transparent"
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <Icon
                          size={16}
                          className={isActive ? "text-brand-accent" : "text-white/50"}
                        />
                        <span className="text-sm font-medium truncate">{item.label}</span>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <span className="text-[11px] font-mono text-white/40">
                          {item.hint}
                        </span>
                        {isActive && <CornerDownLeft size={13} className="text-brand-primary" />}
                      </div>
                    </button>
                  );
                })
              )}
            </div>

            {/* Footer hint */}
            <div className="flex items-center justify-between px-4 py-2.5 border-t border-white/10 bg-surface/30 text-[11px] text-white/45">
              <span className="flex items-center gap-1.5">
                <Sparkles size={12} className="text-brand-accent" />
                Sowrirajan M · Quick Command Palette
              </span>
              <span className="font-mono">↑↓ navigate · ↵ select</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
