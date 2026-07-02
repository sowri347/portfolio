import { RESUME } from "@/data/resume";
import { Briefcase, Calendar, MapPin } from "lucide-react";
import { motion } from "framer-motion";

export default function Experience() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <section id="experience" className="py-20 px-6 relative">
      <div className="max-w-4xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-20">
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
            className="text-3xl sm:text-4xl font-extrabold tracking-tight font-heading text-white max-w-2xl mx-auto mb-4"
          >
            Where I've contributed
          </motion.h3>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-white/60 text-sm max-w-xl mx-auto"
          >
            Internships and hands-on roles where I shipped real features and production-grade APIs.
          </motion.p>
          <div className="w-12 h-1 bg-brand-primary mx-auto mt-4 rounded-full" />
        </div>

        {/* Timeline Container */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="relative max-w-xl mx-auto pl-10 border-l-2 border-brand-primary/20"
        >
          {RESUME.experience.map((exp, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="relative mb-16 last:mb-0 text-left"
            >
              {/* Timeline dot */}
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 300, delay: index * 0.15 + 0.1 }}
                className="absolute -left-[49px] top-6 p-1.5 rounded-full bg-bg border-2 border-brand-primary glow-ring z-10"
              >
                <div className="h-2 w-2 rounded-full bg-brand-primary" />
              </motion.div>

              {/* Date Capsule above the card */}
              <div className="mb-4">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-primary/10 border border-brand-primary/25 text-[11px] font-bold text-brand-primary shadow-sm">
                  <Calendar size={11} />
                  {exp.dates}
                </span>
              </div>

              {/* Card Container */}
              <motion.div
                whileHover={{ y: -5, transition: { type: "spring", stiffness: 300, damping: 20 } }}
                className="p-6 rounded-2xl bg-surface/35 border border-white/5 hover:border-brand-primary/20 backdrop-blur-md shadow-xl transition-all duration-300"
              >
                {/* Meta details / Header Row */}
                <div className="flex items-start gap-4 mb-4">
                  <div className="p-3 rounded-xl bg-brand-primary/10 text-brand-primary shrink-0">
                    <Briefcase size={20} />
                  </div>
                  <div>
                    <h4 className="text-base sm:text-lg font-bold font-heading text-white/95 leading-tight">
                      {exp.role}
                    </h4>
                    <p className="text-brand-accent font-semibold text-xs mt-1">
                      {exp.company}
                    </p>
                    <p className="text-white/40 text-[10px] uppercase font-bold tracking-wider mt-0.5 flex items-center gap-1">
                      <MapPin size={10} />
                      {exp.location}
                    </p>
                  </div>
                </div>

                {/* Bullet lists */}
                <ul className="flex flex-col gap-2.5 list-disc pl-5 text-white/60 text-xs sm:text-sm leading-relaxed">
                  {exp.bullets.map((bullet, bIdx) => (
                    <li key={bIdx} className="hover:text-white/80 transition-colors">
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
