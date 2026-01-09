import React from 'react'
import { motion } from "motion/react";


const Title = ({ title, desc }) => {
  return (
    <div
     className='flex flex-col mt-20 items-center text-center mb-10'>
        <motion.h2
        
        initial={{ opacity: 0, y: 30}}
           whileInView={{ opacity: 1, y: 0}}
           transition={{ duration: 0.5 }}
           viewport={{ once : true}}
        
        className='text-3xl sm:text-5xl font-medium text-gray-800 dark:text-white'>
            {title}
        </motion.h2>
        
        {desc && (
          <motion.p
          initial={{ opacity: 0, y: 20}}
           whileInView={{ opacity: 1, y: 0}}
           transition={{ duration: 0.6 }}
           viewport={{ once : true}}
          
          className='max-w-lg text-gray-500 dark:text-white/75 mt-4 text-sm sm:text-base'>
              {desc}
          </motion.p>
        )}
    </div>
  )
}

export default Title