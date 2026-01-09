import React, { useState, useEffect } from "react";
import ThemeToggleBtn from "./ThemeToggleBtn";
import { motion } from "motion/react"

const Navbar = ({ theme, setTheme }) => { 
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = sidebarOpen ? "hidden" : "auto";
    return () => (document.body.style.overflow = "auto");
  }, [sidebarOpen]);

  return (
    <>
      <motion.div
      
      initial={{opacity: 0, y: -50}}
      animate={{opacity: 1, y: 0}}

      transition={{duration: 0.6, ease: 'easeOut'}}

      className="flex justify-between items-center px-4 sm:px-12 lg:px-24 xl:px-40 h-16 sticky top-0 z-30 backdrop-blur-xl bg-white/90
       dark:bg-gray-900/90 text-black dark:text-white border-b border-gray-100 dark:border-gray-800 transition-colors duration-300">        
        <img src="/img/logo.png" alt="logo" className="w-32 sm:w-40 dark:invert transition-all duration-300"/>

        <div className="hidden md:flex gap-6 text-gray-700 dark:text-gray-300 font-medium">
          <a href="#home" className="hover:border-b border-primary dark:hover:text-white transition-colors">Home</a>
          <a href="#services" className="hover:border-b border-primary dark:hover:text-white transition-colors">Services</a>
          <a href="#our-work" className="hover:border-b border-primary dark:hover:text-white transition-colors">Our Work</a>
          <a href="#contact-us" className="hover:border-b border-primary dark:hover:text-white transition-colors">Contact</a>
        </div>

        <ThemeToggleBtn theme={theme} setTheme={setTheme}/>
        <a
          href="#contact-us"
          className="hidden md:flex items-center gap-2 bg-primary text-white px-6 py-2 rounded-full transition-all"
        >
          Connect →
        </a>        
        <button onClick={() => setSidebarOpen(true)} className="md:hidden text-2xl font-bold p-2">
          ☰
        </button>
      </motion.div>
      <div
        className={`fixed inset-0 z-40 md:hidden transition-all duration-300
        ${sidebarOpen ? "translate-x-0" : "translate-x-full"}`}
      >
        <div
          className="absolute inset-0 bg-black/40"
          onClick={() => setSidebarOpen(false)}
        />
        <div className="absolute right-0 top-0 h-full w-72 bg-primary text-white p-8 shadow-2xl">
          <button
            className="absolute top-6 right-6 text-2xl font-bold p-2"
            onClick={() => setSidebarOpen(false)}
          >
            ✕
          </button>
          <nav className="mt-16 flex flex-col gap-6 text-lg font-semibold">
            <a onClick={() => setSidebarOpen(false)} href="#home">Home</a>
            <a onClick={() => setSidebarOpen(false)} href="#services">Services</a>
            <a onClick={() => setSidebarOpen(false)} href="#our-work">Our Work</a>
            <a onClick={() => setSidebarOpen(false)} href="#contact-us">Contact</a>
          </nav>
        </div>
      </div>
    </>
  );
};
export default Navbar;