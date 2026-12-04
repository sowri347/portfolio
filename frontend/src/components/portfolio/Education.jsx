import { RESUME } from "@/data/resume";
import { GraduationCap, Calendar, MapPin } from "lucide-react";
import { motion } from "framer-motion";

export default function Education() {
  return (
    <section id="education" className="py-20 px-6 relative">
      <div className="max-w-5xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-14">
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
            Academic Background
          </motion.h3>
          <div className="w-12 h-1 bg-brand-primary mx-auto mt-4 rounded-full" />
        </div>

        {/* Education Card */}
        <div className="max-w-2xl mx-auto space-y-6">
          {RESUME.education.map((edu, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5 }}
              whileHover={{ y: -4 }}
              className="p-6 sm:p-7 rounded-2xl bg-surface/40 border border-white/10 card-sheen backdrop-blur-md shadow-xl text-left"
            >
              <div className="flex flex-col sm:flex-row sm:items-center gap-5">
                <div className="p-3.5 rounded-2xl bg-brand-primary/15 text-brand-primary shrink-0 self-start">
                  <GraduationCap size={26} />
                </div>
                <div className="flex-grow">
                  <h4 className="text-lg sm:text-xl font-bold font-heading text-white leading-tight">
                    {edu.institution}
                  </h4>
                  <p className="text-brand-accent font-semibold text-sm mt-1">
                    {edu.degree}
                  </p>

                  <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mt-4 pt-4 border-t border-white/10 text-xs text-white/60">
                    {edu.dates && (
                      <span className="flex items-center gap-1.5 font-mono">
                        <Calendar size={13} className="text-brand-primary" />
                        {edu.dates}
                      </span>
                    )}
                    <span className="flex items-center gap-1.5">
                      <MapPin size={13} className="text-brand-accent" />
                      {edu.location}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
