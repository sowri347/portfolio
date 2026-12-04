import { useState, useMemo } from "react";
import { RESUME } from "@/data/resume";
import * as Icons from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const FILTER_TABS = [
  { id: "all", label: "All Domains" },
  { id: "backend", label: "Backend & Core" },
  { id: "ai", label: "AI & NLP" },
  { id: "data", label: "Databases & Data" },
  { id: "testing", label: "Testing & QA" },
  { id: "tools", label: "Tools & Cloud" },
];

export default function Skills() {
  const [activeFilter, setActiveFilter] = useState("all");

  const filteredGroups = useMemo(() => {
    if (activeFilter === "all") return RESUME.skills;
    return RESUME.skills.filter((group) => group.domain === activeFilter);
  }, [activeFilter]);

  const renderIcon = (iconName) => {
    const IconComponent = Icons[iconName] || Icons.Cpu;
    return <IconComponent size={20} className="text-brand-primary" />;
  };

  return (
    <section
      id="skills"
      className="py-20 px-6 bg-surface/10 relative border-y border-white/5"
    >
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-10">
          <motion.h2
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-xs font-semibold uppercase tracking-widest text-brand-primary mb-3"
          >
            Technical Matrix
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-3xl sm:text-4xl font-extrabold tracking-tight font-heading"
          >
            Skills &amp; Technologies
          </motion.h3>
          <p className="text-white/55 text-sm mt-3 max-w-xl mx-auto">
            Filter by engineering track to explore my stack across backend systems,
            databases, AI/RAG pipelines, and test automation.
          </p>
        </div>

        {/* Interactive Role/Domain Filter Bar */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {FILTER_TABS.map((tab) => {
            const isActive = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveFilter(tab.id)}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition-all border ${
                  isActive
                    ? "bg-brand-primary text-white border-brand-primary shadow-md shadow-brand-primary/25"
                    : "bg-white/5 text-white/65 border-white/10 hover:bg-white/10 hover:text-white"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Skills Cards Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          <AnimatePresence mode="popLayout">
            {filteredGroups.map((skillGroup) => (
              <motion.div
                layout
                key={skillGroup.category}
                initial={{ opacity: 0, scale: 0.95, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.25 }}
                whileHover={{ y: -5 }}
                className="p-6 rounded-2xl bg-surface/40 border border-white/10 card-sheen backdrop-blur-md transition-all text-left shadow-lg flex flex-col"
              >
                <div className="flex items-center justify-between gap-3 mb-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-brand-primary/15 flex items-center justify-center shrink-0">
                      {renderIcon(skillGroup.icon)}
                    </div>
                    <h4 className="font-bold text-base font-heading text-white/95">
                      {skillGroup.category}
                    </h4>
                  </div>
                  <span className="text-[11px] font-mono text-white/40 bg-white/5 px-2 py-0.5 rounded-md">
                    {skillGroup.items.length}
                  </span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {skillGroup.items.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 rounded-xl bg-white/[0.04] border border-white/10 text-xs text-white/80 font-medium transition-colors hover:bg-brand-primary/15 hover:text-white hover:border-brand-primary/30 cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
