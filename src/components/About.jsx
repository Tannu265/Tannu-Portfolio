import React from "react";
import { motion } from "framer-motion";
import { aboutInfo } from '../assets/assets'

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.15 }
  }
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
};

const About = () => {
    return (
        <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        viewport={{ once: true }}
        id='about'
        className="py-24"
        >
        <div className="container mx-auto px-6 max-w-4xl">
        {/*Heading */}
        <h2 className='text-3xl font-bold text-center mb-4 font-display'>Who
          <span className='gradient-text'> I am</span>
        </h2>
        <p className='text-gray-400 text-center max-w-2xl mx-auto mb-16'>Get to know more about my background and passion</p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          viewport={{ once: true, amount: 0.2 }}
          className="glass-card rounded-2xl p-8"
        >
          <h3 className='text-2xl font-semibold mb-6 font-display'>My Journey</h3>
          <p className='text-gray-300 mb-6'>I am a passionate and detail-oriented Full Stack Software Developer with a strong interest in designing, developing, and deploying scalable web applications. I enjoy working across the entire software development lifecycle, from creating intuitive user interfaces to building robust backend systems and managing databases. My technical interests include modern web technologies, cloud computing, software architecture, API development, and performance optimization.</p>
          <p className='text-gray-300 mb-6'>I am enthusiastic about problem-solving and continuously learning new technologies to stay updated with industry trends. I enjoy working with frontend frameworks, backend development, database management, and DevOps practices to create efficient and user-friendly solutions. My goal is to develop high-quality software that delivers real value to users while maintaining clean, maintainable, and secure code.</p>
          <p className='text-gray-300 mb-6'>Beyond coding, I am interested in exploring emerging technologies such as Artificial Intelligence, Machine Learning, Cloud Services, and Microservices Architecture. I value teamwork, collaboration, and continuous improvement, and I am always eager to take on challenging projects that help me grow as a developer and contribute to innovative solutions.</p>
          

          {/* cards */}
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className='grid grid-cols-1 md:grid-cols-3 gap-6'
          >
          {
            aboutInfo.map((data, index) => (
                <motion.div
                  key={index}
                  variants={item}
                  className='bg-neutral-900/80 border border-white/5 rounded-2xl p-6 transition-transform duration-300 hover:-translate-y-2 hover:border-cyan-500/40 cursor-pointer'
                >
                  <div className='text-teal-300 text-4xl mb-4'>
                    <data.icon />
                  </div>
                  <h3 className='text-xl font-semibold mb-3'>{data.title}</h3>
                  <p className='text-gray-400'>{data.description}</p>
                </motion.div>
            ))
          }
          </motion.div>
        </motion.div>
        </div>
    </motion.div>
    )
}

export default About
