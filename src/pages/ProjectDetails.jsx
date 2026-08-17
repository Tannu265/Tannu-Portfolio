import React from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FaArrowLeft, FaGithub } from "react-icons/fa";
import { projects } from "../assets/assets";

const ProjectDetails = () => {
  const { id } = useParams();
  const project = projects.find((p) => p.slug === id);

  if (!project) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center pt-32 pb-16 px-6 text-center">
        <h1 className="text-3xl font-bold mb-4 font-display">Project not found</h1>
        <p className="text-gray-400 mb-8">The project you&apos;re looking for doesn&apos;t exist.</p>
        <Link to="/#projects" className="px-6 py-3 bg-teal-700 rounded-lg font-medium hover:bg-teal-600 transition duration-300">
          Back to Projects
        </Link>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="min-h-screen pt-28 pb-20 px-6"
    >
      <div className="container mx-auto max-w-4xl">
        <Link
          to="/#projects"
          className="inline-flex items-center gap-2 text-teal-300 hover:text-cyan-300 transition duration-300 mb-8"
        >
          <FaArrowLeft /> Back to Projects
        </Link>

        <motion.img
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          src={project.image}
          alt={project.title}
          className="w-full h-72 md:h-96 object-cover rounded-2xl mb-10 border border-white/10"
        />

        <h1 className="text-3xl md:text-4xl font-bold mb-4 font-display">
          {project.title}
        </h1>

        <div className="flex flex-wrap gap-2 mb-8">
          {project.tech.map((item, index) => (
            <span
              key={index}
              className="px-3 py-1 bg-teal-900/40 border border-cyan-500/20 rounded-full text-sm"
            >
              {item}
            </span>
          ))}
        </div>

        <div className="flex gap-4 mb-12">
          <a
            href={project.code}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-teal-700 rounded-lg font-medium hover:bg-teal-600 transition duration-300"
          >
            <FaGithub /> View Code
          </a>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.2 }}
          className="glass-card rounded-2xl p-8 mb-8"
        >
          <h2 className="text-xl font-semibold mb-3 font-display">
            <span className="gradient-text">Overview</span>
          </h2>
          <p className="text-gray-300">{project.overview}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.2 }}
          className="glass-card rounded-2xl p-8 mb-8"
        >
          <h2 className="text-xl font-semibold mb-3 font-display">
            <span className="gradient-text">The Challenge</span>
          </h2>
          <p className="text-gray-300">{project.challenge}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.2 }}
          className="glass-card rounded-2xl p-8 mb-8"
        >
          <h2 className="text-xl font-semibold mb-3 font-display">
            <span className="gradient-text">The Solution</span>
          </h2>
          <p className="text-gray-300">{project.solution}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.2 }}
          className="glass-card rounded-2xl p-8"
        >
          <h2 className="text-xl font-semibold mb-4 font-display">
            <span className="gradient-text">Key Highlights</span>
          </h2>
          <ul className="space-y-3">
            {project.highlights.map((point, index) => (
              <li key={index} className="flex items-start gap-3 text-gray-300">
                <span className="mt-2 w-1.5 h-1.5 rounded-full bg-teal-300 shrink-0" />
                {point}
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default ProjectDetails;
