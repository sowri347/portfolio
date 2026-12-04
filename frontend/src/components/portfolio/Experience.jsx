import { RESUME } from "@/data/resume";
import { Briefcase, Calendar, MapPin } from "lucide-react";
import { motion } from "framer-motion";

export default function Experience() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.55 } },
  };

  return (
    <section id="experience" className="py-20 px-6 relative">
      <div className="max-w-4xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-xs font-semibold uppercase tracking-widest text-brand-primary mb-3"
          >
            Experience
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-3xl sm:text-4xl font-extrabold tracking-tight font-heading text-white max-w-2xl mx-auto mb-3"
          >
            Where I've contributed
          </motion.h3>
          <p className="text-white/60 text-sm max-w-xl mx-auto">
            Internships delivering FastAPI backend services, NLP screening systems,
            PostgreSQL query optimization, and automated QA workflows.
          </p>
          <div className="w-12 h-1 bg-brand-primary mx-auto mt-4 rounded-full" />
        </div>

        {/* Timeline Container */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="relative max-w-2xl mx-auto pl-9 sm:pl-10 border-l-2 border-brand-primary/25"
        >
          {RESUME.experience.map((exp, index) => (
            <motion.div
              key={`${exp.company}-${exp.role}`}
              variants={itemVariants}
              className="relative mb-14 last:mb-0 text-left"
            >
              {/* Timeline dot */}
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{
                  type: "spring",
                  stiffness: 300,
                  delay: index * 0.12 + 0.1,
                }}
                className="absolute -left-[45px] sm:-left-[49px] top-6 p-1.5 rounded-full bg-bg border-2 border-brand-primary glow-ring z-10"
              >
                <div className="h-2 w-2 rounded-full bg-brand-primary" />
              </motion.div>

              {/* Date Capsule */}
              <div className="mb-3">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-primary/10 border border-brand-primary/25 text-[11px] font-bold text-brand-primary shadow-sm">
                  <Calendar size={11} />
                  {exp.dates}
                </span>
              </div>

              {/* Card Container */}
              <motion.div
                whileHover={{ y: -4 }}
                className="p-6 rounded-2xl bg-surface/40 border border-white/10 card-sheen backdrop-blur-md shadow-xl transition-all duration-300"
              >
                <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-xl bg-brand-primary/15 text-brand-primary shrink-0">
                      <Briefcase size={20} />
                    </div>
                    <div>
                      <h4 className="text-base sm:text-lg font-bold font-heading text-white/95 leading-tight">
                        {exp.role}
                      </h4>
                      <p className="text-brand-accent font-semibold text-xs sm:text-sm mt-1">
                        {exp.company}
                      </p>
                      <p className="text-white/45 text-[11px] uppercase font-bold tracking-wider mt-1 flex items-center gap-1">
                        <MapPin size={11} />
                        {exp.location}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Role Tags */}
                {exp.tags && (
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {exp.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-0.5 rounded-md bg-white/5 border border-white/10 text-[11px] font-mono text-white/70"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                {/* Bullet lists */}
                <ul className="flex flex-col gap-2.5 list-disc pl-5 text-white/70 text-xs sm:text-sm leading-relaxed">
                  {exp.bullets.map((bullet, bIdx) => (
                    <li
                      key={bIdx}
                      className="hover:text-white/95 transition-colors"
                    >
                      {bullet}
                    </li>
                  ))}
                </ul>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
