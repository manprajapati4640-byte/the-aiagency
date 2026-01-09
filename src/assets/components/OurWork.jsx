import React from "react";
import Title from "./Title";
import { motion } from "motion/react";


const OurWork = () => {
  const workData = [
    {
      title: "Mobile app marketing",
      description: "we turn bold ideas into powerful digital solutions that connect, engage...",
      image: "/img/moblie.jpg", 
    },
    {
      title: "Dashboard management",
      description: "we help you execute your plan and deliver results.",
      image: "/img/dashbord.jpg", 
    },
    {
      title: "Fitness app promotion",
      description: "we help you create a marketing strategy that drives results",
      image: "/img/fitness.jpg", 
    }
  ];

  return (
    <>
    <motion.div
        initial={{ opacity: 0, y: 30}}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }} 
        viewport={{ once : true}}

        id="our-work"
        className="flex flex-col  items-center gap-7 px-4 sm:px-12 lg:px-24 xl:px-40 text-gray-700 dark:text-white"
       >
        <Title
        title="Our latest work"
        desc="From strategy to execution, we craft digital solutions that move your business forward"
        />
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-5xl">
        {
          workData.map((work, index) => (
            <motion.div
            initial="hidden"
               whileInView="visible"
               transition={{ staggerChildren:0.2 }} 
               viewport={{ once : true}}
            
            key={index} className="flex flex-col hover:scale-105 duration-500 transition-all cursor-pointer bg-white dark:bg-gray-800 p-2 rounded-xl shadow-sm">             
              <div className="aspect-video w-full overflow-hidden rounded-xl">
                <img src={work.image} className="w-full h-full object-cover" alt={work.title} />
              </div>
              <h3 className="mt-3 mb-2 text-lg font-semibold">{work.title}</h3>             
              <p className="text-sm opacity-60 w-5/6 flex-grow">{work.description}</p>
            </motion.div>
          ))
        }
       </div>
    </motion.div>

<div className="max-w-5xl mx-auto px-6">
        <hr className=" border-t-2 mt-10 pt-10 border-gray-200 dark:border-gray-800" />
      </div>
    </>
  );
};

export default OurWork;