import React from "react";
import { motion } from "framer-motion";

const Footer = () => {
    return (
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          viewport={{ once: true }}
          className='py-8 border-t border-white/5'
        >
        <div className='container mx-auto px-6 text-center'>
        <p className='text-gray-400'>
          &copy; 2026 Crafted by <span className="gradient-text font-medium">Tannu Jha</span>. All rights reserved.
        </p>
        </div>
        </motion.div>
    )
}

export default Footer
