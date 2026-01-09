import React from "react";
import { motion } from "motion/react";

const Hero = () => {
  return (
    <div
      id="hero"
      className="relative flex flex-col items-center gap-6 py-20 px-4
      sm:px-12 lg:px-24 xl:px-40 text-center w-full overflow-hidden text-gray-700
      dark:text-white bg-white dark:bg-black"
       >
      <div
        className="absolute top-1/2 left-[70%] -translate-x-1/2 -translate-y-1/2
         w-[250px] h-[250px] sm:w-[500px] sm:h-[500px]
          bg-blue-500 opacity-90
           blur-[90px] sm:blur-[120px]
            rounded-full z-0 pointer-events-none"
      ></div>
      <motion.div
        initial={{ opacity: 0, y: 20}}
        whileInView={{opacity: 1, y:0}}
        transition={{ duration: 0.5, delay:0.7}}
        viewport={{ once : true}}   
      className="relative z-10 inline-flex items-center gap-2 border border-gray-300 p-1.5 pr-4 rounded-full bg-white/20 backdrop-blur-sm">
        <img
          className="w-12 h-6 object-contain dark:invert"
          src="/img/user.png"
          alt="user icon"
        />
        <p className="text-xs font-medium">Trusted by 10K+ people</p>
      </motion.div>
      <motion.h1
        initial={{ opacity: 0, y: 40}}
        whileInView={{opacity: 1, y:0}}
        transition={{ duration: 0.5, delay:0.8}}
        viewport={{ once : true}}
        className="relative z-10 text-4xl sm:text-5xl md:text-6xl xl:text-[84px] font-medium
        xl:leading-[95px] max-w-5xl"
      >
        Turning imagination into
        <span
          className="bg-gradient-to-r from-[#5044E5] to-[#4d8cea]
          bg-clip-text text-transparent"
        >
          {" "}
          digital
        </span>{" "}
        impact.
      </motion.h1>
      <motion.p
           initial={{ opacity: 0, y: 40}}
        whileInView={{opacity: 1, y:0}}
        transition={{ duration: 0.6, delay:0.8}}
        viewport={{ once : true}}

        className="relative z-10 text-sm sm:text-lg font-medium text-gray-500 dark:text-white/75
        max-w-4/5 sm:max-w-lg pb-3"
      >
        Creating meaningful connections and turning big ideas into interactive
        digital experiences.
      </motion.p>

      <motion.div
       initial={{ opacity: 0, scale: 0.9}}
        whileInView={{opacity: 1, scale: 1}}
        transition={{ duration: 0.6, delay:2}}
        viewport={{ once : true}}
      
      className="relative z-20 mt-8 shadow-2xl rounded-2xl overflow-hidden">
        <img src="/img/group.jpg" alt="group" className="w-full max-w-6xl" />
      </motion.div>
    </div>
  );
};

export default Hero;
