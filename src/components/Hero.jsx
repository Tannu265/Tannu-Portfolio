import React from 'react';
import { motion } from 'framer-motion';
import { assets } from '../assets/assets'

const Hero = () => {
    return (
        <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        viewport={{ once: true }}
        id="home"
        className='min-h-screen flex items-center pt-20 pb-16 relative overflow-hidden'
        >
        <div className='container mx-auto px-6 flex flex-col md:flex-row items-center justify-between relative z-10'>
           {/* left side content */}
           <motion.div
             initial={{ opacity: 0, x: -40 }}
             animate={{ opacity: 1, x: 0 }}
             transition={{ duration: 0.8, ease: 'easeOut', delay: 0.15 }}
             className='md:w-1/2 mb-10 md:mb-0'
           >
           <p className='text-teal-300 font-medium tracking-wide mb-3'>Welcome to my portfolio</p>
           <h1 className='text-4xl md:text-6xl font-bold mb-4 font-display'>Hi, I&apos;m <span className='gradient-text'>Tannu Jha</span></h1>
           <h2 className='text-2xl md:text-4xl font-semibold mb-6 typewriter text-white/90'>Software Developer</h2>
           <p className='text-lg text-gray-300 mb-8 max-w-lg'>I create stunning web experiences with modern technologies and innovative design.</p>
           <div className='flex flex-wrap gap-4'>
            <a href='#projects' className='px-6 py-3 bg-teal-600 rounded-lg font-medium hover:bg-teal-700 transition duration-300 shadow-lg shadow-teal-900/40'>View Work</a>
            <a
              href='/resume/Tannu_Jha_Full_Stack_Developer.pdf'
              download="annu_Jha_Full_Stack_Developer.pdf"
              className='px-6 py-3 rounded-lg font-medium border border-emerald-500 text-emerald-300 hover:bg-emerald-500 hover:text-white transition duration-300'
            >
              Download Resume
            </a>
            <a href='#contact' className='px-6 py-3 border border-cyan-500 rounded-lg font-medium hover:bg-cyan-500 transition duration-300'>Contact Me</a>
           </div>
        </motion.div>
        {/* right side image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.3 }}
          className='md:w-1/2 flex justify-center'
        >
            <div className='relative w-64 h-64 md:w-80 md:h-80'>
                {/* rotating gradient ring */}
                <motion.div
                  className='absolute -inset-3 rounded-full'
                  style={{
                    background: 'conic-gradient(from 0deg, #14B8A6, #22D3EE, #10B981, #14B8A6)',
                  }}
                  animate={{ rotate: 360 }}
                  transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
                />
                
                    <motion.img
                    animate={{ y: [0, -20, 0] }}
                    transition={{
                        duration: 4,
                        repeat: Infinity,
                        repeatType: "loop",
                        ease: "easeOut"
                    }}
                    className='relative rounded-full w-64 h-64 md:w-80 md:h-80 object-cover z-10 border-4 border-black'
                     src={assets.profileImg} alt='profile' />
                </div>
        
        </motion.div>
    </div>
        </motion.div>
    )
}

export default Hero
