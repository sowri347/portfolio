import { RESUME } from "@/data/resume";
import { Award, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";

export default function Certifications() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100, damping: 15 } },
  };

  return (
    <section id="certifications" className="py-20 px-6 bg-surface/10 border-y border-white/5 relative">
      <div className="max-w-5xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-xs font-semibold uppercase tracking-widest text-brand-primary mb-3"
          >
            Credentials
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
          {RESUME.certifications.map((cert, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={{ y: -6, transition: { type: "spring", stiffness: 300, damping: 20 } }}
              className="p-5 rounded-2xl bg-surface/35 border border-white/5 hover:border-brand-primary/20 backdrop-blur-md shadow-lg flex flex-col items-center text-center justify-between transition-colors duration-300"
            >
              <div className="p-3 rounded-full bg-brand-primary/10 text-brand-primary mb-4 flex items-center justify-center">
                <ShieldCheck size={24} />
              </div>

              <div className="flex-grow flex flex-col justify-center">
                <h4 className="font-bold text-sm sm:text-base font-heading text-white/95 leading-snug mb-1">
                  {cert.name}
                </h4>
                {cert.issuer && (
                  <p className="text-brand-accent text-xs font-semibold uppercase tracking-wider">
                    {cert.issuer}
                  </p>
                )}
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
