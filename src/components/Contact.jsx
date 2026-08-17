import React from "react";
import { motion } from "framer-motion";
import { FaGithub, FaMapMarkerAlt, FaPhone } from "react-icons/fa";
import { FaEnvelope, FaLinkedin } from "react-icons/fa6";
import { SiLeetcode } from "react-icons/si";
import { socials } from "../assets/assets";
import GeminiChat from "./GeminiChat";

const Contact = () => {
    return (
        <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: 'easeOut' }}
        viewport={{ once: true, amount: 0.2 }}
        id='contact'
        className='py-24'
        >
        <div className='container mx-auto px-6'>
           <h2 className='text-3xl font-bold text-center mb-4 font-display'>
            Get In
            <span className='gradient-text'> Touch</span>
           </h2>
           <p className='text-gray-400 text-center max-w-2xl mx-auto mb-16'>Have a project in mind or want to collaborate? Let&apos;s talk</p>

           <div className='max-w-3xl mx-auto mb-16'>
             <GeminiChat />
           </div>

           <div className='grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-5xl mx-auto'>
              {/* contact form  */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7, ease: 'easeOut' }}
                viewport={{ once: true, amount: 0.2 }}
              >
                  <form className='space-y-6 glass-card rounded-2xl p-8'>
            <div>
              <label htmlFor="name" className='block text-gray-300 mb-2'>Your Name</label>
              <input
              id="name"
              className='w-full bg-neutral-900/60 border border-dark-400 rounded-lg px-4 py-3 outline-none focus:border-cyan-500 transition duration-300'
              type="text"/>
        </div>
            <div>
              <label htmlFor="email" className='block text-gray-300 mb-2'>Email Address</label>
              <input
              id="email"
              className='w-full bg-neutral-900/60 border border-dark-400 rounded-lg px-4 py-3 outline-none focus:border-cyan-500 transition duration-300'
              type="text"/>
        </div>

        <div>
              <label htmlFor="message" className='block text-gray-300 mb-2'>Your Message</label>
              <textarea
              id="message"
              className='w-full h-40 bg-neutral-900/60 border border-dark-400 rounded-lg px-4 py-3 outline-none focus:border-cyan-500 transition duration-300'
              />
        </div>
        <button type='submit' className='w-full px-6 py-3 bg-teal-700 rounded-lg font-medium hover:bg-cyan-500 transition duration-300'>
            Send Message
        </button>

            </form>
           </motion.div>
           {/*contact information */}
           <motion.div
             initial={{ opacity: 0, x: 30 }}
             whileInView={{ opacity: 1, x: 0 }}
             transition={{ duration: 0.7, ease: 'easeOut' }}
             viewport={{ once: true, amount: 0.2 }}
             className='space-y-8'
           >
           <div className='flex items-start'>
             <div className='text-teal-300 text-2xl mr-4'>
                <FaMapMarkerAlt />
             </div>
             <div>
                <h3 className='text-lg font-semibold mb-2'>Location</h3>
                <p className='text-gray-400'>Kolkata</p>
             </div>
           </div>

           <div className='flex items-start'>
             <div className='text-teal-300 text-2xl mr-4'>
                <FaEnvelope />
             </div>
             <div>
                <h3 className='text-lg font-semibold mb-2'>Email</h3>
                <p className='text-gray-400'>jhatannu26@gmail.com</p>
             </div>
           </div>

           <div className='flex items-start'>
             <div className='text-teal-300 text-2xl mr-4'>
                <FaPhone />
             </div>
             <div>
                <h3 className='text-lg font-semibold mb-2'>Phone</h3>
                <p className='text-gray-400'>+91 8420003787</p>
             </div>
           </div>

           <div className='pt-4'>
              <h3 className='text-lg font-semibold mb-4'>Follow Me</h3>
              <div className='flex space-x-4'>
              <a href={socials.github} target="_blank" rel="noopener noreferrer" className='w-12 h-12 rounded-full bg-neutral-800 flex items-center justify-center text-teal-300 hover:bg-purple-500 hover:text-white transition duration-300'>
                <FaGithub />
              </a>

               <a href={socials.linkedin} target="_blank" rel="noopener noreferrer" className='w-12 h-12 rounded-full bg-neutral-800 flex items-center justify-center text-teal-300 hover:bg-sky-400 hover:text-white transition duration-300'>
                <FaLinkedin />
              </a>

               <a href={socials.leetcode} target="_blank" rel="noopener noreferrer" className='w-12 h-12 rounded-full bg-neutral-800 flex items-center justify-center text-teal-300 hover:bg-yellow-500 hover:text-white transition duration-300'>
                <SiLeetcode />
              </a>

              </div>
           </div>

           </motion.div>
        </div>
    </div>

        </motion.div>
    )
}

export default Contact
