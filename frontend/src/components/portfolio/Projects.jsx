import { RESUME } from "@/data/resume";
import { ExternalLink, Cpu, CheckCircle } from "lucide-react";
import { motion } from "framer-motion";

export default function Projects() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const techContainerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.05,
      },
    },
  };

  const techBadgeVariants = {
    hidden: { opacity: 0, scale: 0.8, y: 5 },
    visible: { opacity: 1, scale: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 15 } },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <section id="projects" className="py-20 px-6 bg-surface/10 border-y border-white/5 relative">
      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-xs font-semibold uppercase tracking-widest text-brand-primary mb-3"
          >
            My Portfolio
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-3xl sm:text-4xl font-extrabold tracking-tight font-heading"
          >
            Featured Projects
          </motion.h3>
        </div>

        {/* Projects Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {RESUME.projects.map((project, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={{ y: -8, transition: { type: "spring", stiffness: 300, damping: 20 } }}
              className="group flex flex-col rounded-2xl bg-surface/35 border border-white/5 hover:border-brand-primary/20 backdrop-blur-md overflow-hidden shadow-xl transition-colors duration-300"
            >
              
              {/* Image Frame */}
              <div className="relative h-48 w-full overflow-hidden bg-white/5">
                <img
                  src={project.image}
                  alt={project.name}
                  className="h-full w-full object-cover object-center group-hover:scale-110 transition-transform duration-700"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-bg via-transparent to-transparent opacity-80" />
              </div>

              {/* Body */}
              <div className="p-6 flex flex-col flex-grow text-left">
                
                {/* Tech Stack Badges */}
                <motion.div
                  variants={techContainerVariants}
                  className="flex flex-wrap gap-1.5 mb-4"
                >
                  {project.tech.map((t, idx) => (
                    <motion.span
                      key={idx}
                      variants={techBadgeVariants}
                      className="px-2 py-0.5 rounded-md bg-brand-primary/10 border border-brand-primary/10 text-xs text-brand-primary font-bold tracking-wide cursor-default"
                    >
                      {t}
                    </motion.span>
                  ))}
                </motion.div>

                {/* Project Title */}
                <h4 className="text-lg font-bold font-heading mb-2 text-white/95 group-hover:text-brand-primary transition-colors duration-300">
                  {project.name}
                </h4>

                {/* Description */}
                <p className="text-white/60 text-sm leading-relaxed mb-5 flex-grow">
                  {project.description}
                </p>

                {/* Feature checklist */}
                <div className="pt-4 border-t border-white/5">
                  <h5 className="text-xs font-semibold uppercase tracking-wider text-white/40 mb-2.5">
                    Key Features
                  </h5>
                  <ul className="flex flex-col gap-2">
                    {project.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-white/70">
                        <CheckCircle size={14} className="text-brand-accent mt-0.5 shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
