import React from "react";
import { motion } from "framer-motion";
import { certificates } from "../assets/assets";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } }
};

const cardVariant = {
  hidden: { opacity: 0, y: 30, scale: 0.96 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.55, ease: 'easeOut' } }
};

const Certificates = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: "easeOut" }}
      viewport={{ once: true, amount: 0.2 }}
      id="certificates"
      className="py-24"
    >
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-4 font-display">
          Certificates
          <span className="gradient-text"> &amp; Achievements</span>
        </h2>
        <p className="text-gray-400 text-center max-w-2xl mx-auto mb-16">
          Courses, certifications and recognitions along the way
        </p>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto"
        >
          {certificates.map((cert, index) => (
            <motion.div
              key={index}
              variants={cardVariant}
              className={`rounded-2xl overflow-hidden transition-transform duration-300 hover:-translate-y-2 cursor-pointer ${
                cert.highlight
                  ? "bg-gradient-to-br from-teal-900/50 via-cyan-900/30 to-neutral-900 border border-teal-400/40"
                  : "glass-card hover:border-cyan-500/40"
              }`}
            >
              <div className="relative">
                <img
                  src={cert.image}
                  alt={cert.title}
                  className="w-full h-36 object-cover"
                />
                <div className="absolute top-3 left-3 w-9 h-9 rounded-full bg-black/60 backdrop-blur-sm flex items-center justify-center text-teal-300 text-base border border-teal-400/30">
                  <cert.icon />
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-lg font-semibold mb-2">{cert.title}</h3>
                <p className="text-gray-400 text-sm">{cert.issuer}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.div>
  );
};

export default Certificates;
