import React from 'react'
import { motion } from "motion/react";

const TrustedBy = () => {
  const companies = [
    { id: 1, name: "Google", logo: "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg" },
    { id: 2, name: "Microsoft", logo: "https://upload.wikimedia.org/wikipedia/commons/9/96/Microsoft_logo_%282012%29.svg" },
    { id: 3, name: "Apple", logo: "https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg" }, 
    { id: 4, name: "Netflix", logo: "https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg" },
    { id: 5, name: "Amazon", logo: "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg" },
    { id: 6, name: "Meta", logo: "https://upload.wikimedia.org/wikipedia/commons/7/7b/Meta_Platforms_Inc._logo.svg" }
  ]

  return (
    /* ભૂલ અહીં હતી: મલ્ટિપલ ડિવ્સને લપેટવા માટે Fragment (<>...</>) જોઈએ */
    <>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }} 
        className='py-12 text-center relative overflow-hidden'>
        
        <div className='absolute top-1/2 left-[60%] -translate-x-1/2 -translate-y-1/2
          w-[200px] h-[200px] bg-blue-500 opacity-15 blur-[80px] rounded-full -z-10 pointer-events-none'>
        </div>

        <motion.h3 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }} 
          className='font-medium text-gray-500 dark:text-gray-400 mb-8 uppercase tracking-[0.2em] text-[10px] md:text-xs'>
          Trusted by Leading Companies
        </motion.h3>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            visible: {
              transition: {
                staggerChildren: 0.2 
              }
            }
          }}
          className='flex items-center justify-center flex-wrap gap-8 md:gap-14 px-6 max-w-5xl mx-auto'>
          
          {companies.map((company) => (
            <motion.img
              key={company.id}
              variants={{
                hidden: { opacity: 0, y: 10 },
                visible: { opacity: 1, y: 0 }
              }}
              transition={{ duration: 0.5 }}
              src={company.logo} 
              alt={company.name}
              className='h-5 md:h-6 w-auto object-contain brightness-0 dark:invert opacity-50 hover:opacity-100 transition-all duration-300'
            />
          ))}
        </motion.div>
      </motion.div>
      <div className="max-w-5xl mx-auto px-6">
        <hr className=" border-t-2 border-gray-200 dark:border-gray-800" />
      </div>
    </>
  )
}
export default TrustedBy