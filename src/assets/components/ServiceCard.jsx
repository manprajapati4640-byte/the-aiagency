import React, { useState } from "react";
import { motion } from "framer-motion"; // જો એરર આવે તો "motion/react" પાછું કરી દેજો

// અહીં index ઉમેર્યો છે
const ServiceCard = ({ service, index = 0 }) => { 
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setPosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  if (!service) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      // હવે index એરર નહીં આપે
      transition={{ duration: 0.5, delay: index * 0.2 }} 
      viewport={{ once: true }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setOpacity(1)}
      onMouseLeave={() => setOpacity(0)}
      className="relative isolate overflow-hidden max-w-lg m-2 sm:m-4 rounded-xl border border-gray-200 dark:border-gray-700 shadow-2xl shadow-gray-100 dark:shadow-white/10 group"
    >
      {/* Spotlight Effect */}
      <div
        className="pointer-events-none blur-3xl rounded-full bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 w-[300px] h-[300px] absolute z-0 transition-opacity duration-500 mix-blend-soft-light"
        style={{
          top: position.y - 150,
          left: position.x - 150,
          opacity: opacity,
        }}
      />

      <div className="flex items-center gap-10 p-5 pt-3 transition-all rounded-[10px] bg-white dark:bg-gray-900 z-10 relative m-[1px]">
        <div className="bg-gray-100 dark:bg-gray-700 rounded-full min-w-fit">
          {service.img && service.img.trim() !== "" ? (
            <div className="w-20 h-20 m-2 flex items-center justify-center bg-white dark:bg-gray-900 rounded-full overflow-hidden">
              <img
                src={service.img}
                alt={service.title || "service"}
                className="w-12 h-12 object-contain brightness-0 dark:invert dark:brightness-200 transition-all duration-300"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = "https://via.placeholder.com/80?text=Icon";
                }}
              />
            </div>
          ) : (
            <div className="w-20 h-20 bg-blue-100 dark:bg-gray-800 rounded-full m-2 flex items-center justify-center text-blue-500 font-bold">
              {service.title ? service.title.charAt(0) : "S"}
            </div>
          )}
        </div>

        <div className="flex-1">
          <h3 className="font-bold text-xl text-gray-800 dark:text-white">
            {service.title || "No Title"}
          </h3>
          <p className="text-sm mt-2 text-gray-600 dark:text-gray-400 leading-relaxed">
            {service.description || "No Description"}
          </p>
        </div>
      </div>
    </motion.div>
  );
};

export default ServiceCard;