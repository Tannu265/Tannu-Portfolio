import React from "react";
import { motion } from "framer-motion";
import { education } from "../assets/assets";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15 } }
};

const item = {
  hidden: { opacity: 0, x: -30 },
  show: { opacity: 1, x: 0, transition: { duration: 0.55, ease: 'easeOut' } }
};

const Education = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: "easeOut" }}
      viewport={{ once: true, amount: 0.2 }}
      id="education"
      className="py-24"
    >
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-4 font-display">
          Academic
          <span className="gradient-text"> Background</span>
        </h2>
        <p className="text-gray-400 text-center max-w-2xl mx-auto mb-16">
          Academic background that shaped my foundation
        </p>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="max-w-3xl mx-auto relative"
        >
          {/* vertical timeline line */}
          <div className="absolute left-[27px] top-2 bottom-2 w-px bg-gradient-to-b from-teal-400/60 via-cyan-400/30 to-transparent hidden sm:block" />

          <div className="space-y-6">
            {education.map((edu, index) => (
              <motion.div
                key={index}
                variants={item}
                className="glass-card rounded-2xl p-6 sm:pl-8 flex flex-col sm:flex-row gap-4 sm:gap-6 relative hover:-translate-y-1 hover:border-cyan-500/40 transition-transform duration-300"
              >
                <div className="shrink-0 w-14 h-14 rounded-full bg-teal-900/40 border border-teal-500/30 flex items-center justify-center text-cyan-400 text-2xl z-10">
                  <edu.icon />
                </div>
                <div className="flex-1">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mb-1">
                    <h3 className="text-lg font-semibold">{edu.degree}</h3>
                    <span className="text-sm text-cyan-400 font-medium whitespace-nowrap">{edu.duration}</span>
                  </div>
                  <p className="text-gray-400 text-sm mb-2">{edu.institution}</p>
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="px-3 py-1 bg-teal-900/40 border border-teal-500/20 rounded-full text-xs font-medium text-teal-300">
                      {edu.score}
                    </span>
                  </div>
                  {edu.note && (
                    <p className="text-gray-500 text-xs mt-3">{edu.note}</p>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default Education;
