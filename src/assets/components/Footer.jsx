import React from 'react';
import { motion } from "motion/react";

const Footer = ({ theme }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
      className='bg-slate-50 dark:bg-gray-950 py-8 sm:mt-10 px-4 sm:px-10 lg:px-24 xl:px-40'
    >
      <div className='flex justify-between lg:items-center max-lg:flex-col gap-8'>
        
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <img src='/img/logo.png' className='w-32 sm:w-36 dark:invert' alt='Logo' />
          <p className='max-w-md mt-3 text-gray-600 dark:text-gray-400 text-sm'>
            From strategy to execution, we craft digital solutions that move your business forward.
          </p>
          <ul className='flex flex-wrap text-gray-600 dark:text-gray-400 gap-5 mt-4'>
            <li><a className='hover:text-primary text-sm transition-colors' href='#hero'>Home</a></li>
            <li><a className='hover:text-primary text-sm transition-colors' href='#services'>Services</a></li>
            <li><a className='hover:text-primary text-sm transition-colors' href='#our-work'>Our Work</a></li>
            <li><a className='hover:text-primary text-sm transition-colors' href='#contact-us'>Contact Us</a></li>
          </ul>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className='text-gray-600 dark:text-gray-400'
        >
          <h3 className='font-semibold text-base'>Subscribe to our newsletter</h3>
          <p className='text-sm mt-1 mb-4'>
            The latest news and resources, sent weekly.
          </p>
          <div className='flex gap-2'>
            <input
              type='email'
              placeholder='Email address'
              className='max-w-[200px] w-full p-2 text-sm outline-none rounded dark:text-gray-200 bg-transparent border border-gray-300 dark:border-gray-500 focus:border-primary transition-all'
            />
            <button className='bg-primary text-white text-sm rounded px-4 py-2 hover:bg-opacity-90 transition-all'>
              Subscribe
            </button>
          </div>
        </motion.div>
      </div>

      <hr className='border-gray-300 dark:border-gray-600 my-5' />
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        viewport={{ once: true }}
        className='text-xs sm:text-sm text-gray-500 flex justify-center sm:justify-between items-center gap-4 flex-wrap'
      >
        <p>© 2026 GreatStack - All Rights Reserved.</p>

        <div className='flex items-center gap-4'>
          <a href="https://www.instagram.com/xr_man__?igsh=ejRkYmlxNTEydW51"><img src='/img/insta.png' className='w-8 h-8 hover:scale-110 transition-transform' alt='Instagram' /></a>
          <a href="https://www.facebook.com/share/1E1WMsev4J/"><img src='/img/facebook.png' className='w-8 h-8 hover:scale-110 transition-transform' alt='Facebook' /></a>
          <a href="https://www.linkedin.com/in/man-prajapati-053371396?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app">
          <img src='/img/linkdin.png' className='w-8 h-8 hover:scale-110 transition-transform' alt='LinkedIn' /></a>
          <a href="#"><img src='/img/twittar.png' className='w-8 h-8 hover:scale-110 transition-transform' alt='Twitter' /></a>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default Footer;