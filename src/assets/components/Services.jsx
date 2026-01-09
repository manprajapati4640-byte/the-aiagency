import React from 'react';
import Title from './Title';
import ServiceCard from './ServiceCard';
import { motion } from "motion/react";

const Services = () => {
    const ServicesData = [
        {
            title: 'Advertising',
            description: 'we turn bold ideas into digital solutions that connect, engage, and convert customers.',
            img: '/img/Advertising.png' 
        },
        {
            title: 'Content marketing',
            description: 'we help you execute your plan, optimize strategies, and deliver exceptional results.',
            img: '/img/social.png'
        },
        {
            title: 'Content writing',
            description: 'we help you execute your plan, optimize content, and deliver impactful results.',
            img: '/img/writing.png'
        },
        {
            title: 'Social media',
            description: 'we help you build a strong social media presence and engage with your audience.',
            img: '/img/twitter.png'
        }
    ];
    const containerVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: { 
            opacity: 1, 
            y: 0,
            transition: { 
                staggerChildren: 0.2,
                duration: 0.6
            } 
        }
    };

    return (
        <>
            <motion.div
                id='services' 
                variants={containerVariants} 
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }} 
                className='relative flex flex-col items-center gap-7 px-4 sm:px-12 lg:px-24 xl:px-40 pt-24 text-gray-700 dark:text-white'
            > 
                {/* Background Image */}
                <img src='' alt='' className='absolute -top-110 -left-70 -z-1 dark:hidden'/>

                <Title 
                    title='How can we help?' 
                    desc='From strategy to execution we craft digital solutions that move your business forward.'
                />

                <div className='grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-7xl mt-10'>
                    {ServicesData.map((service, index) => (
                        <ServiceCard key={index} service={service} index={index} />
                    ))}
                </div>
            </motion.div>

            <div className="max-w-5xl mx-auto px-6">
                <hr className="border-t-2 mt-10 border-gray-200 dark:border-gray-800" />
            </div>
        </> 
    );
};

export default Services;