import { useState } from 'react'
import { motion } from 'framer-motion'
import { FaBars } from 'react-icons/fa'
import { FaXmark } from 'react-icons/fa6'
import { HiSparkles } from 'react-icons/hi2'

const navItems = ["home", "about","education", "skills", "certificates", "projects", "contact"];

const Navbar = () => {
  const [showMenu, setShowMenu] = useState(false);

  return (
    <motion.nav
      initial={{ opacity: 0, y: -30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
      className="fixed top-0 left-0 w-full z-50 bg-black/70 backdrop-blur-md py-4 px-6 border-b border-white/5"
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center">

        {/* Logo */}
        <a href="#home" className="text-2xl font-bold font-display">
          Tannu<span className="gradient-text">Jha</span>
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8">
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item}`}
              className="text-white/80 hover:text-teal-300 capitalize transition duration-300"
            >
              {item}
            </a>
          ))}

          {/* AI-style "Let's Talk" CTA */}
          <a
            href="#contact"
            className="talk-btn flex items-center gap-2 px-5 py-2 rounded-full font-medium text-sm text-white hover:scale-105 transition-transform duration-300"
          >
            <HiSparkles className="text-base" />
            Let&apos;s Talk
          </a>
        </div>

        {/* Mobile Toggle Button */}
        <div className="md:hidden text-white z-50">
          {showMenu ? (
            <FaXmark
              onClick={() => setShowMenu(false)}
              className="text-2xl cursor-pointer"
            />
          ) : (
            <FaBars
              onClick={() => setShowMenu(true)}
              className="text-2xl cursor-pointer"
            />
          )}
        </div>
      </div>

      {/* Mobile Menu (Overlay Style) */}
      <div
        className={`fixed top-0 left-0 w-full h-screen bg-black/95 flex flex-col items-center justify-center gap-8 text-white text-xl transform transition-transform duration-300 ${
          showMenu ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {navItems.map((item) => (
          <a
            key={item}
            href={`#${item}`}
            onClick={() => setShowMenu(false)}
            className="hover:text-teal-300 capitalize"
          >
            {item}
          </a>
        ))}
        <a
          href="#contact"
          onClick={() => setShowMenu(false)}
          className="talk-btn flex items-center gap-2 px-6 py-3 rounded-full font-medium text-base text-white"
        >
          <HiSparkles />
          Let&apos;s Talk
        </a>
      </div>
    </motion.nav>
  )
}

export default Navbar
