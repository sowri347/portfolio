import { RESUME } from "@/data/resume";
import { MapPin, GraduationCap, Award } from "lucide-react";
import { motion } from "framer-motion";

export default function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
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
            Engineering meaningful software, one API at a time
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
          {/* Left Description Column (7 Columns) */}
          <motion.div
            variants={itemVariants}
            className="lg:col-span-7 text-left flex flex-col justify-between h-full"
          >
            <div>
              <p className="text-white/70 leading-relaxed text-base mb-6">
                Recent Information Technology graduate with practical experience in Python, FastAPI, SQL, PostgreSQL, JavaScript, and API development through internships and projects. Experienced in developing AI-powered applications, optimizing backend systems, and implementing scalable software solutions. Eager to apply strong programming, problem-solving, and software development skills in a challenging entry-level software engineering role.
              </p>
              <p className="text-white/70 leading-relaxed text-base mb-6">
                I enjoy building <strong className="text-white font-semibold">scalable backends</strong>, designing clean REST APIs, and shipping <strong className="text-white font-semibold">AI-powered features</strong> using LLMs, RAG pipelines and vector search. My recent focus has been on turning real business problems — CRMs, document intelligence and code review — into practical, deployable products.
              </p>
            </div>

            {/* Language Badges directly underneath */}
            <div className="flex flex-wrap gap-3 mt-4">
              <span className="px-3.5 py-1.5 rounded-full border border-brand-primary/20 bg-brand-primary/5 text-xs font-semibold text-brand-primary flex items-center gap-1.5 shadow-sm">
                <span className="text-xs">🌐</span>
                English · Professional Working Proficiency
              </span>
              <span className="px-3.5 py-1.5 rounded-full border border-brand-primary/20 bg-brand-primary/5 text-xs font-semibold text-brand-primary flex items-center gap-1.5 shadow-sm">
                <span className="text-xs">🗣️</span>
                Tamil · Native / Fluent
              </span>
            </div>
          </motion.div>

          {/* Right Cards Column (5 Columns) */}
          <motion.div
            variants={itemVariants}
            className="lg:col-span-5 flex flex-col gap-6"
          >
            {/* 2x2 Grid of Stats */}
            <div className="grid grid-cols-2 gap-4">
              {/* Stat 1 */}
              <motion.div
                whileHover={{ y: -4, transition: { type: "spring", stiffness: 300, damping: 20 } }}
                className="p-5 rounded-2xl bg-surface/40 border border-white/5 hover:border-brand-primary/20 backdrop-blur-md shadow-xl text-left transition-colors duration-300"
              >
                <p className="text-white/40 text-[10px] font-bold uppercase tracking-wider mb-1">Internships</p>
                <p className="text-white text-2xl font-extrabold font-heading">3+</p>
              </motion.div>
              {/* Stat 2 */}
              <motion.div
                whileHover={{ y: -4, transition: { type: "spring", stiffness: 300, damping: 20 } }}
                className="p-5 rounded-2xl bg-surface/40 border border-white/5 hover:border-brand-primary/20 backdrop-blur-md shadow-xl text-left transition-colors duration-300"
              >
                <p className="text-white/40 text-[10px] font-bold uppercase tracking-wider mb-1">AI Projects</p>
                <p className="text-white text-2xl font-extrabold font-heading">3</p>
              </motion.div>
              {/* Stat 3 */}
              <motion.div
                whileHover={{ y: -4, transition: { type: "spring", stiffness: 300, damping: 20 } }}
                className="p-5 rounded-2xl bg-surface/40 border border-white/5 hover:border-brand-primary/20 backdrop-blur-md shadow-xl text-left transition-colors duration-300"
              >
                <p className="text-white/40 text-[10px] font-bold uppercase tracking-wider mb-1">Core Stack</p>
                <p className="text-white text-lg font-bold font-heading leading-tight pt-1">Python / FastAPI</p>
              </motion.div>
              {/* Stat 4 */}
              <motion.div
                whileHover={{ y: -4, transition: { type: "spring", stiffness: 300, damping: 20 } }}
                className="p-5 rounded-2xl bg-surface/40 border border-white/5 hover:border-brand-primary/20 backdrop-blur-md shadow-xl text-left transition-colors duration-300"
              >
                <p className="text-white/40 text-[10px] font-bold uppercase tracking-wider mb-1">Based In</p>
                <p className="text-white text-lg font-bold font-heading pt-1">Chennai, IN</p>
              </motion.div>
            </div>

            {/* Bottom Education Card */}
            <motion.div
              whileHover={{ y: -4, transition: { type: "spring", stiffness: 300, damping: 20 } }}
              className="p-5 rounded-2xl bg-surface/40 border border-white/5 hover:border-brand-primary/20 backdrop-blur-md shadow-xl text-left flex items-start gap-4 transition-all duration-300"
            >
              <div className="p-3 rounded-xl bg-brand-primary/10 text-brand-primary shrink-0">
                <GraduationCap size={24} />
              </div>
              <div className="flex-grow">
                <h4 className="text-sm font-bold text-white leading-snug">
                  B.Tech, Information Technology
                </h4>
                <p className="text-white/40 text-xs mt-1">
                  Sathyabama Institute of Science and Technology - 2021 – 2025
                </p>
                <div className="flex items-center gap-4 mt-3 pt-3 border-t border-white/5 text-[11px] text-white/50">
                  <span className="flex items-center gap-1">
                    <MapPin size={12} className="text-brand-primary" />
                    Chennai, India
                  </span>
                  <span className="flex items-center gap-1 font-semibold text-brand-primary">
                    <Award size={12} />
                    CGPA: 6.7 / 10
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
