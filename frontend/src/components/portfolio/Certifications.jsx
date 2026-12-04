import { RESUME } from "@/data/resume";
import { ShieldCheck, Globe } from "lucide-react";
import { motion } from "framer-motion";

export default function Certifications() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 110, damping: 16 },
    },
  };

  return (
    <section
      id="certifications"
      className="py-20 px-6 bg-surface/10 border-y border-white/5 relative"
    >
      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-14">
          <motion.h2
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-xs font-semibold uppercase tracking-widest text-brand-primary mb-3"
          >
            Credentials &amp; Languages
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-3xl sm:text-4xl font-extrabold tracking-tight font-heading"
          >
            Certifications
          </motion.h3>
        </div>

        {/* Certifications Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {RESUME.certifications.map((cert) => (
            <motion.div
              key={cert.name}
              variants={cardVariants}
              whileHover={{ y: -6 }}
              className="p-6 rounded-2xl bg-surface/40 border border-white/10 card-sheen backdrop-blur-md shadow-lg flex flex-col items-center text-center justify-between transition-colors duration-300"
            >
              <div className="p-3 rounded-full bg-brand-primary/15 text-brand-primary mb-4 flex items-center justify-center">
                <ShieldCheck size={24} />
              </div>

              <div className="flex-grow flex flex-col justify-center">
                <h4 className="font-bold text-sm sm:text-base font-heading text-white/95 leading-snug mb-1.5">
                  {cert.name}
                </h4>
                {cert.issuer && (
                  <p className="text-brand-accent text-[11px] font-mono font-semibold uppercase tracking-wider mb-2">
                    {cert.issuer}
                  </p>
                )}
                {cert.focus && (
                  <p className="text-white/50 text-xs leading-relaxed">
                    {cert.focus}
                  </p>
                )}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Languages Strip */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-10 flex flex-wrap items-center justify-center gap-3"
        >
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-white/45 mr-2">
            <Globe size={14} className="text-brand-primary" />
            Languages:
          </span>
          {RESUME.languages.map((lang) => (
            <span
              key={lang.name}
              className="px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-semibold text-white/85"
            >
              {lang.name}{" "}
              <span className="text-white/45 font-normal">· {lang.level}</span>
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
