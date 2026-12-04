import { RESUME } from "@/data/resume";
import { MapPin, GraduationCap, Briefcase, Layers, Cpu } from "lucide-react";
import { motion } from "framer-motion";

export default function About() {
  const totalSkills = RESUME.skills.reduce(
    (sum, group) => sum + group.items.length,
    0
  );

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.55 } },
  };

  return (
    <section id="about" className="py-20 px-6 relative">
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-xs font-semibold uppercase tracking-widest text-brand-primary mb-3"
          >
            About Me
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-3xl sm:text-4xl font-extrabold tracking-tight font-heading text-white max-w-2xl mx-auto leading-tight"
          >
            Full-stack logic, reliable APIs &amp; intelligent workflows
          </motion.h3>
          <div className="w-12 h-1 bg-brand-primary mx-auto mt-4 rounded-full" />
        </div>

        {/* Two Column Layout */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
        >
          {/* Left Description Column */}
          <motion.div
            variants={itemVariants}
            className="lg:col-span-7 text-left flex flex-col justify-between h-full"
          >
            <div className="space-y-5">
              <p className="text-white/75 leading-relaxed text-base">
                {RESUME.summary}
              </p>
              <p className="text-white/65 leading-relaxed text-base">
                Across my internships and 2026 engineering projects, I have worked across{" "}
                <strong className="text-white font-semibold">
                  Java (Spring Boot, Spring Data JPA)
                </strong>{" "}
                and{" "}
                <strong className="text-white font-semibold">
                  Python (FastAPI, LangChain, ChromaDB)
                </strong>{" "}
                — pairing relational databases like PostgreSQL and MySQL with JWT security,
                automated QA workflows, and containerized Docker deployments.
              </p>
            </div>

            {/* Languages & Availability Strip */}
            <div className="flex flex-wrap gap-3 mt-7">
              {RESUME.languages.map((lang) => (
                <span
                  key={lang.name}
                  className="px-3.5 py-1.5 rounded-full border border-brand-primary/25 bg-brand-primary/10 text-xs font-semibold text-brand-primary flex items-center gap-1.5 shadow-sm"
                >
                  <span>{lang.name}</span>
                  <span className="text-white/40">·</span>
                  <span className="text-white/80">{lang.level}</span>
                </span>
              ))}
            </div>
          </motion.div>

          {/* Right Cards Column */}
          <motion.div
            variants={itemVariants}
            className="lg:col-span-5 flex flex-col gap-5"
          >
            {/* 2x2 Stats Grid */}
            <div className="grid grid-cols-2 gap-4">
              <motion.div
                whileHover={{ y: -4 }}
                className="p-5 rounded-2xl bg-surface/40 border border-white/10 card-sheen backdrop-blur-md shadow-xl text-left"
              >
                <div className="flex items-center justify-between mb-1">
                  <p className="text-white/45 text-[10px] font-bold uppercase tracking-wider">
                    Internships
                  </p>
                  <Briefcase size={14} className="text-brand-primary" />
                </div>
                <p className="text-white text-2xl font-extrabold font-heading">
                  {RESUME.experience.length}
                </p>
                <p className="text-[11px] text-white/50 mt-0.5">
                  HackGeniX &amp; Skill Vertex
                </p>
              </motion.div>

              <motion.div
                whileHover={{ y: -4 }}
                className="p-5 rounded-2xl bg-surface/40 border border-white/10 card-sheen backdrop-blur-md shadow-xl text-left"
              >
                <div className="flex items-center justify-between mb-1">
                  <p className="text-white/45 text-[10px] font-bold uppercase tracking-wider">
                    Featured Projects
                  </p>
                  <Layers size={14} className="text-brand-accent" />
                </div>
                <p className="text-white text-2xl font-extrabold font-heading">
                  {RESUME.projects.length}
                </p>
                <p className="text-[11px] text-white/50 mt-0.5">
                  Java · FastAPI · AI/RAG
                </p>
              </motion.div>

              <motion.div
                whileHover={{ y: -4 }}
                className="p-5 rounded-2xl bg-surface/40 border border-white/10 card-sheen backdrop-blur-md shadow-xl text-left"
              >
                <div className="flex items-center justify-between mb-1">
                  <p className="text-white/45 text-[10px] font-bold uppercase tracking-wider">
                    Verified Skills
                  </p>
                  <Cpu size={14} className="text-brand-secondary" />
                </div>
                <p className="text-white text-2xl font-extrabold font-heading">
                  {totalSkills}+
                </p>
                <p className="text-[11px] text-white/50 mt-0.5">
                  Across {RESUME.skills.length} domains
                </p>
              </motion.div>

              <motion.div
                whileHover={{ y: -4 }}
                className="p-5 rounded-2xl bg-surface/40 border border-white/10 card-sheen backdrop-blur-md shadow-xl text-left"
              >
                <div className="flex items-center justify-between mb-1">
                  <p className="text-white/45 text-[10px] font-bold uppercase tracking-wider">
                    Location
                  </p>
                  <MapPin size={14} className="text-emerald-400" />
                </div>
                <p className="text-white text-lg font-bold font-heading pt-0.5">
                  Chennai, IN
                </p>
                <p className="text-[11px] text-white/50 mt-0.5">
                  Tamil Nadu · Remote Ready
                </p>
              </motion.div>
            </div>

            {/* Bottom Education Summary Card */}
            <motion.div
              whileHover={{ y: -4 }}
              className="p-5 rounded-2xl bg-surface/40 border border-white/10 card-sheen backdrop-blur-md shadow-xl text-left flex items-start gap-4"
            >
              <div className="p-3 rounded-xl bg-brand-primary/15 text-brand-primary shrink-0">
                <GraduationCap size={24} />
              </div>
              <div className="flex-grow">
                <h4 className="text-sm font-bold text-white leading-snug">
                  {RESUME.education[0].degree}
                </h4>
                <p className="text-white/55 text-xs mt-1">
                  {RESUME.education[0].institution}
                </p>
                <div className="flex flex-wrap items-center gap-4 mt-3 pt-3 border-t border-white/5 text-[11px] text-white/55">
                  <span className="flex items-center gap-1">
                    <MapPin size={12} className="text-brand-primary" />
                    {RESUME.education[0].location}
                  </span>
                  <span className="font-mono text-brand-accent">
                    {RESUME.education[0].dates}
                  </span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
