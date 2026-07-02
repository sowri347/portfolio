import { RESUME } from "@/data/resume";
import * as Icons from "lucide-react";
import { motion } from "framer-motion";

export default function Skills() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.95, y: 15 },
    visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.5 } },
  };

  const badgeContainerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.05,
      },
    },
  };

  const badgeItemVariants = {
    hidden: { opacity: 0, scale: 0.8, y: 8 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { type: "spring", stiffness: 300, damping: 15 },
    },
  };

  // Helper to render Lucide Icons dynamically
  const renderIcon = (iconName) => {
    const IconComponent = Icons[iconName] || Icons.Cpu;
    return <IconComponent size={20} className="text-brand-primary" />;
  };

  return (
    <section id="skills" className="py-20 px-6 bg-surface/10 relative border-y border-white/5">
      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-xs font-semibold uppercase tracking-widest text-brand-primary mb-3"
          >
            My Expertise
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-3xl sm:text-4xl font-extrabold tracking-tight font-heading"
          >
            Skills & Technologies
          </motion.h3>
        </div>

        {/* Skills Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {RESUME.skills.map((skillGroup, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              className="p-6 rounded-2xl bg-surface/35 border border-white/5 hover:border-brand-primary/20 backdrop-blur-md transition-all text-left shadow-lg"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2.5 rounded-xl bg-brand-primary/10 flex items-center justify-center">
                  {renderIcon(skillGroup.icon)}
                </div>
                <h4 className="font-bold text-base sm:text-lg font-heading text-white/95">
                  {skillGroup.category}
                </h4>
              </div>

              {/* Skills badges */}
              <motion.div
                variants={badgeContainerVariants}
                className="flex flex-wrap gap-2.5"
              >
                {skillGroup.items.map((skill, sIdx) => (
                  <motion.span
                    key={sIdx}
                    variants={badgeItemVariants}
                    className="px-3.5 py-1.5 rounded-xl bg-white/5 border border-white/5 text-sm text-white/70 font-medium transition-colors hover:bg-brand-primary/10 hover:text-white hover:border-brand-primary/10 cursor-default"
                  >
                    {skill}
                  </motion.span>
                ))}
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
