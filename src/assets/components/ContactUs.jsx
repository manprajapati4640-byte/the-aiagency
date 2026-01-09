import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import Title from "./Title";
import { motion } from "motion/react";


const ContactUs = () => {
  const form = useRef();
  const [isSending, setIsSending] = useState(false);

  const sendEmail = (e) => {
    e.preventDefault();
    setIsSending(true);

    emailjs
      .sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID, 
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID, 
        form.current, 
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      )
      .then(
        () => {
          alert("Sent successfully!");
          setIsSending(false);
          e.target.reset(); 
        },
        (error) => {
          alert("Failed to send. Please try again. " + error.text);
          setIsSending(false);
        }
      );
  };

  return (
    <motion.div
         initial="hidden"
        whileInView="visible"
        viewport={{ once : true}}
        transition={{ staggerChildren: 0.2 }}
    id="contact-us" className="flex flex-col items-center gap-7 px-4 sm:px-12 lg:px-24 xl:px-40 pt-30 text-gray-700 dark:text-white">
      <Title
        title="Reach out to us"
        desc="From strategy to execution, we craft digital solutions that move your business forward."/>
      <motion.form
      
              initial={{ opacity: 0, y: 30}}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }} 
              viewport={{ once : true}}
      
      ref={form} onSubmit={sendEmail} className="grid sm:grid-cols-2 gap-3 sm:gap-5 max-w-2xl w-full">
        
        <input  type="hidden"   name="website_name"  value="My Agency Website"  />
        <div>
          <p className="mb-2 text-sm font-medium">Your Name</p>
          <div className="flex items-center pl-3 rounded-lg border border-gray-300
           dark:border-gray-600 focus-within:ring-2 focus-within:ring-blue-500 transition-all">
            <input  type="text"  name="name"  
              placeholder="Enter your name"   autoComplete="off"
              className="w-full p-3 text-sm outline-none bg-transparent"  required  />
          </div>
        </div>
        <div>
          <p className="mb-2 text-sm font-medium">Email ID</p>
          <div className="flex items-center pl-3 rounded-lg border border-gray-300 dark:border-gray-600
           focus-within:ring-2 focus-within:ring-blue-500 transition-all">
            <input  type="email"  name="email"  placeholder="Enter your email" 
              autoComplete="off" className="w-full p-3 text-sm outline-none bg-transparent" 
              required />
          </div>
        </div>
        <div className="sm:col-span-2">
          <p className="mb-2 text-sm font-medium">Message</p>
          <textarea  name="message"  rows={5}  placeholder="Enter your message" 
            className="w-full p-3 text-sm outline-none rounded-lg border border-gray-300 dark:border-gray-600 
            focus:ring-2 focus:ring-blue-500 bg-transparent transition-all" 
            required 
          />
        </div>

        <div className="sm:col-span-2 flex justify-center mt-4">
          <button type="submit"  disabled={isSending}
            className={`w-full sm:w-60 flex items-center justify-center gap-2 text-white text-sm font-medium px-10
                 py-4 rounded-xl cursor-pointer transition-all active:scale-95 shadow-lg ${
              isSending ? "bg-gray-400 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700 hover:scale-105"
            }`}>
            {isSending ? "Sending..." : "Submit Now"}
          </button>
        </div>
      </motion.form>
    </motion.div>
  );
};

export default ContactUs;