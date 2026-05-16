// AboutWordmark.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "motion/react"


const AboutWord = () => {

  const navigate = useNavigate();

  return (

    <section className="bg-[#f5f5f5] w-full">
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-16 md:py-24">

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, amount: 0.5 }}
          className="flex items-center justify-center text-[52px] sm:text-[72px] md:text-[110px] lg:text-[140px] font-bold leading-none tracking-tight text-black text-center md:text-left">
          About Wordmark
        </motion.h1>

        {/* Content */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-3 gap-10 items-center">

          {/* Left Text */}
          <div className="flex justify-center lg:justify-start">
            <motion.h2
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true, amount: 0.5 }}
              className="text-4xl md:text-5xl font-bold leading-11  text-black max-w-sm">
              About us and <br />
              why we write <br />
              for you?
            </motion.h2>
          </div>

          {/* Center Image */}
          <div className="flex justify-center">
            <motion.img
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              viewport={{ once: true, amount: 0.4 }}
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1200&auto=format&fit=crop"
              alt="Team"
              className="w-full md:w-162 lg:w-187 h-105 md:h-140 object-cover rounded-[28px]"
            />
          </div>

          {/* Right Content */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            viewport={{ once: true, amount: 0.4 }}
            className="flex flex-col items-center lg:items-start text-center lg:text-left">
            <p
              className="text-gray-700 text-lg leading-6 max-w-sm ">
              Where technology meets lifestyle and business insights.
              Our blog is dedicated to delivering the latest trends,
              informative articles, and expert opinions on a diverse
              range of topics.
            </p>

            <button
              onClick={() => navigate(`/about-word`)}
              className="mt-8 bg-black text-white px-7 py-3 rounded-full flex items-center gap-2  transition-all duration-300 hover:text-black hover:bg-white cursor-pointer">
              About us
              <span className="text-xl">→</span>
            </button>
          </motion.div>
        </div>
      </div>

    </section>
  );
};

export default AboutWord;