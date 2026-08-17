import React from 'react';
import { motion } from 'framer-motion';
import { projects } from '../assets/assets';
import ProjectCard from './ProjectCard';

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } }
};

const cardVariant = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } }
};

const Projects = () => {
    return (
    <section id="projects" className="scroll-mt-24">
    <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: 'easeOut' }}
        viewport={{ once: true }}
        className='py-24'
        >
        <div className='container mx-auto px-6'>
         <h2 className='text-3xl font-bold text-center mb-4 font-display'>
            Project 
         <span className='gradient-text'> Showcase</span>
         </h2>
         <p className='text-gray-400 text-center max-w-2xl mx-auto mb-16'>A selection of my recent work — click Case Study to see the full breakdown</p>
           <motion.div
             variants={container}
             initial="hidden"
             whileInView="show"
             viewport={{ once: true, amount: 0.15 }}
             className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto'
           >
            {
               projects.map((project, index)=>(
                <motion.div key={index} variants={cardVariant}>
                  <ProjectCard {...project}/>
                </motion.div>
               ))
            }
           </motion.div>
        </div>
    </motion.div>
    </section>
    )
}
export default Projects
