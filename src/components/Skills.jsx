import React from "react";
import { motion } from "framer-motion";
import { skills } from "../assets/assets";

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const cardVariant = {
  hidden: {
    opacity: 0,
    y: 30,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: "easeOut",
    },
  },
};

const Skills = () => {
  return (
    <section id="skills" className="py-24">
      <div className="container mx-auto px-6">

        {/* Heading */}
        <motion.h2
          className="text-3xl font-bold text-center mb-4 font-display"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Tech <span className="gradient-text">Stack</span>
        </motion.h2>

        {/* Description */}
        <motion.p
          className="text-gray-400 text-center max-w-2xl mx-auto mb-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          Technologies I work with, grouped by development area.
        </motion.p>

        {/* Skills Grid */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="
            grid
            grid-cols-1
            lg:grid-cols-2
            gap-6
            max-w-6xl
            mx-auto
            items-start
          "
        >
          {skills.map((skill, index) => {
            const CategoryIcon = skill.icon;

            return (
              <motion.div
                key={index}
                variants={cardVariant}
                className="
                  glass-card
                  rounded-2xl
                  p-6
                  self-start
                  w-full
                  hover:-translate-y-2
                  transition
                  duration-300
                "
              >
                {/* Category Header */}
                <div className="flex items-center mb-6">
                  <CategoryIcon
                    className="w-10 h-10 text-teal-300 mr-4 shrink-0"
                  />

                  <h3 className="text-xl font-semibold font-display">
                    {skill.title}
                  </h3>
                </div>

                {/* Technologies */}
                <div className="grid gap-4">
                  {skill.technologies.map((tech, techIndex) => {
                    const TechIcon = tech.icon;

                    return (
                      <div
                        key={techIndex}
                        className="
                          border
                          border-white/10
                          rounded-xl
                          p-4
                          bg-white/5
                        "
                      >
                        {/* Technology Name + Percentage */}
                        <div className="flex items-center gap-3 mb-3">
                          <TechIcon className="text-xl text-teal-300 shrink-0" />

                          <span className="font-medium text-white">
                            {tech.name}
                          </span>

                          <span className="ml-auto text-sm font-semibold gradient-text">
                            {tech.percent}%
                          </span>
                        </div>

                        {/* Progress Bar */}
                        <div className="w-full h-2 bg-neutral-800 rounded-full overflow-hidden">
                          <motion.div
                            className="
                              h-full
                              rounded-full
                              bg-gradient-to-r
                              from-teal-500
                              via-cyan-400
                              to-emerald-500
                            "
                            initial={{ width: 0 }}
                            whileInView={{
                              width: `${tech.percent}%`,
                            }}
                            viewport={{ once: true }}
                            transition={{
                              duration: 1,
                              ease: "easeOut",
                            }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
};

export default Skills;