import { RESUME } from "@/data/resume";
import { GraduationCap, Calendar, Award, MapPin } from "lucide-react";
import { motion } from "framer-motion";

export default function Education() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100, damping: 15 } },
  };

  return (
    <section id="education" className="py-20 px-6 relative">
      <div className="max-w-5xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-xs font-semibold uppercase tracking-widest text-brand-primary mb-3"
          >
            Education
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-3xl sm:text-4xl font-extrabold tracking-tight font-heading text-white"
          >
            Academic background
          </motion.h3>
          <div className="w-12 h-1 bg-brand-primary mx-auto mt-4 rounded-full" />
        </div>

        {/* Education Timeline Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="relative max-w-xl mx-auto pl-10 border-l-2 border-brand-primary/20"
        >
          {RESUME.education.map((edu, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              className="relative mb-12 last:mb-0 text-left"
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

              {/* Card Container */}
              <motion.div
                whileHover={{ y: -5, transition: { type: "spring", stiffness: 300, damping: 20 } }}
                className="p-6 rounded-2xl bg-surface/35 border border-white/5 hover:border-brand-primary/20 backdrop-blur-md shadow-xl transition-all duration-300"
              >
                {/* Meta details / Header Row */}
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-brand-primary/10 text-brand-primary shrink-0">
                    <GraduationCap size={20} />
                  </div>
                  <div className="flex-grow">
                    <h4 className="text-base sm:text-lg font-bold font-heading text-white/95 leading-tight">
                      {edu.institution}
                    </h4>
                    <p className="text-brand-accent font-semibold text-xs mt-1">
                      {edu.degree}
                    </p>
                    
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 mt-3 pt-3 border-t border-white/5 text-[11px] text-white/50">
                      {edu.dates && (
                        <span className="flex items-center gap-1">
                          <Calendar size={11} />
                          {edu.dates}
                        </span>
                      )}
                      <span className="flex items-center gap-1">
                        <MapPin size={11} />
                        {edu.location}
                      </span>
                      {edu.score && (
                        <span className="flex items-center gap-1 font-semibold text-brand-primary">
                          <Award size={11} />
                          {edu.score}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

              </motion.div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
