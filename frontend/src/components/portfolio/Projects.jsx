import { useState, useMemo, useEffect } from "react";
import { RESUME } from "@/data/resume";
import { CheckCircle, Layers, X, ArrowUpRight, Cpu } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const PROJECT_FILTERS = ["All", "Java & Spring Boot", "Full-Stack & AI", "AI & RAG"];

export default function Projects() {
  const [selectedFilter, setSelectedFilter] = useState("All");
  const [activeProject, setActiveProject] = useState(null);

  const filteredProjects = useMemo(() => {
    if (selectedFilter === "All") return RESUME.projects;
    return RESUME.projects.filter((p) => p.category === selectedFilter);
  }, [selectedFilter]);

  useEffect(() => {
    if (!activeProject) return;
    const handleKey = (e) => {
      if (e.key === "Escape") setActiveProject(null);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [activeProject]);

  return (
    <section
      id="projects"
      className="py-20 px-6 bg-surface/10 border-y border-white/5 relative"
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
            Engineering Showcase
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-3xl sm:text-4xl font-extrabold tracking-tight font-heading"
          >
            Featured Projects
          </motion.h3>
          <p className="text-white/55 text-sm mt-3 max-w-xl mx-auto">
            Production-style backend APIs, full-stack platforms, and Retrieval-Augmented
            Generation systems built in 2026.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {PROJECT_FILTERS.map((cat) => {
            const active = selectedFilter === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedFilter(cat)}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition-all border ${
                  active
                    ? "bg-brand-primary text-white border-brand-primary shadow-md shadow-brand-primary/25"
                    : "bg-white/5 text-white/65 border-white/10 hover:bg-white/10 hover:text-white"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Projects Grid (Balanced 2-column on md/lg for 4 projects) */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                layout
                key={project.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3 }}
                whileHover={{ y: -6 }}
                className="group flex flex-col rounded-2xl bg-surface/40 border border-white/10 card-sheen backdrop-blur-md overflow-hidden shadow-xl transition-colors duration-300"
              >
                {/* Image Header */}
                <div className="relative h-52 w-full overflow-hidden bg-gradient-to-br from-brand-primary/20 via-bg to-brand-secondary/20">
                  <img
                    src={project.image}
                    alt={project.name}
                    className="h-full w-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/40 to-transparent" />

                  <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between">
                    <span className="px-3 py-1 rounded-full bg-bg/85 backdrop-blur-md border border-white/15 text-[11px] font-semibold text-brand-accent">
                      {project.category}
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-bg/85 backdrop-blur-md border border-white/15 text-[11px] font-mono text-white/80">
                      {project.year}
                    </span>
                  </div>
                </div>

                {/* Body */}
                <div className="p-6 flex flex-col flex-grow text-left">
                  {/* Tech Stack Badges */}
                  <div className="flex flex-wrap gap-1.5 mb-3.5">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-0.5 rounded-md bg-brand-primary/10 border border-brand-primary/20 text-[11px] text-brand-primary font-mono font-semibold"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Project Title */}
                  <h4 className="text-xl font-bold font-heading mb-1 text-white/95 group-hover:text-brand-primary transition-colors">
                    {project.name}
                  </h4>
                  <p className="text-xs font-medium text-brand-accent/90 mb-3">
                    {project.tagline}
                  </p>

                  {/* Description */}
                  <p className="text-white/65 text-sm leading-relaxed mb-5">
                    {project.description}
                  </p>

                  {/* Feature checklist */}
                  <div className="pt-4 border-t border-white/10 flex-grow">
                    <h5 className="text-[11px] font-semibold uppercase tracking-wider text-white/45 mb-2.5">
                      Implementation Highlights
                    </h5>
                    <ul className="flex flex-col gap-2">
                      {project.features.map((feature, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2 text-xs text-white/75 leading-relaxed"
                        >
                          <CheckCircle
                            size={14}
                            className="text-brand-accent mt-0.5 shrink-0"
                          />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Inspect Architecture Button */}
                  <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between">
                    <button
                      onClick={() => setActiveProject(project)}
                      className="inline-flex items-center gap-2 text-xs font-bold text-brand-primary hover:text-brand-accent transition-colors"
                    >
                      <Layers size={14} />
                      <span>Inspect Architecture</span>
                      <ArrowUpRight size={14} />
                    </button>
                    <span className="text-[11px] font-mono text-white/40">
                      {project.tech.length} technologies
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Architecture Inspector Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveProject(null)}
            className="fixed inset-0 z-[105] flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl rounded-2xl bg-[#0f172a] border border-white/15 shadow-2xl overflow-hidden text-left"
            >
              <div className="flex items-start justify-between gap-4 p-6 border-b border-white/10 bg-surface/50">
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-wider text-brand-accent">
                    {activeProject.category} · {activeProject.year}
                  </span>
                  <h4 className="text-xl font-bold font-heading text-white mt-1">
                    {activeProject.name}
                  </h4>
                  <p className="text-xs text-white/60 mt-1">
                    {activeProject.tagline}
                  </p>
                </div>
                <button
                  onClick={() => setActiveProject(null)}
                  className="p-1.5 rounded-lg text-white/60 hover:text-white hover:bg-white/10"
                  aria-label="Close architecture modal"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="p-6 space-y-5">
                <div>
                  <h5 className="text-xs font-semibold uppercase tracking-wider text-white/45 mb-2.5 flex items-center gap-1.5">
                    <Cpu size={13} className="text-brand-primary" />
                    System Architecture
                  </h5>
                  <ul className="space-y-2">
                    {activeProject.architecture?.map((step, i) => (
                      <li
                        key={i}
                        className="p-3 rounded-xl bg-white/[0.04] border border-white/10 text-xs sm:text-sm font-mono text-white/85 flex items-center gap-2.5"
                      >
                        <span className="text-brand-accent font-bold">
                          0{i + 1}
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h5 className="text-xs font-semibold uppercase tracking-wider text-white/45 mb-2">
                    Tech Stack
                  </h5>
                  <div className="flex flex-wrap gap-2">
                    {activeProject.tech.map((t) => (
                      <span
                        key={t}
                        className="px-3 py-1 rounded-lg bg-brand-primary/15 border border-brand-primary/25 text-xs font-mono text-brand-primary font-semibold"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
