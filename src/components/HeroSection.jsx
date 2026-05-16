import React from "react";
import { motion } from "motion/react";

const HeroSection = () => {
  return (
    <section className="relative overflow-hidden bg-[#f5f1ff] min-h-screen px-4 sm:px-6 lg:px-8 py-10">

      {/* LEFT BG CIRCLE */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1 }}
        className="absolute -left-32 sm:-left-40 lg:-left-52 top-28 
        w-55 sm:w-[320px] lg:w-md 
        h-55 sm:h-80 lg:h-md 
        rounded-full bg-white/70"
      />

      {/* RIGHT BG CIRCLE */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1, delay: 0.2 }}
        className="absolute -right-32 sm:-right-40 lg:-right-52 top-28 
        w-55 sm:w-[320px] lg:w-md 
        h-55 sm:h-80 lg:h-md 
        rounded-full bg-white/70"
      />

      {/* LEFT TAGS */}
      <motion.div
        initial={{ opacity: 0, x: -60 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7 }}
        whileHover={{ scale: 1.08, y: -5 }}
        className="hidden sm:flex absolute left-4 md:left-20 lg:left-36 top-48 lg:top-72
        w-16 h-16 lg:w-20 lg:h-20 rounded-full bg-white border border-white
        shadow-md items-center justify-center text-xs lg:text-sm font-medium cursor-pointer
        hover:bg-black hover:text-white transition-all duration-300"
      >
        Lifestyle
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: -60 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7, delay: 0.2 }}
        whileHover={{ scale: 1.08, y: -5 }}
        className="hidden sm:flex absolute left-6 md:left-24 lg:left-40 top-95 lg:top-107
        w-20 h-20 lg:w-24 lg:h-24 rounded-full bg-white border border-white
        shadow-md items-center justify-center text-xs lg:text-sm cursor-pointer
        hover:bg-black hover:text-white transition-all duration-300"
      >
        Technology
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.4 }}
        whileHover={{ scale: 1.08, y: -5 }}
        className="hidden md:flex absolute left-24 lg:left-60 bottom-20
        w-18 h-18 lg:w-20 lg:h-20 rounded-full bg-white border border-white
        shadow-md items-center justify-center text-xs lg:text-sm font-medium cursor-pointer
        hover:bg-black hover:text-white transition-all duration-300"
      >
        Hobbies
      </motion.div>

      {/* RIGHT TAGS */}
      <motion.div
        initial={{ opacity: 0, x: 60 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7 }}
        whileHover={{ scale: 1.08, y: -5 }}
        className="hidden sm:flex absolute right-4 md:right-20 lg:right-36 top-48 lg:top-72
        w-16 h-16 lg:w-20 lg:h-20 rounded-full bg-white border border-white
        shadow-md items-center justify-center text-xs lg:text-sm font-medium cursor-pointer
        hover:bg-black hover:text-white transition-all duration-300"
      >
        Gaming
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 60 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7, delay: 0.2 }}
        whileHover={{ scale: 1.08, y: -5 }}
        className="hidden sm:flex absolute right-6 md:right-24 lg:right-40 top-95 lg:top-107
        w-20 h-20 lg:w-24 lg:h-24 rounded-full bg-white border border-white
        shadow-md items-center justify-center text-xs lg:text-sm cursor-pointer
        hover:bg-black hover:text-white transition-all duration-300"
      >
        Science
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.4 }}
        whileHover={{ scale: 1.08, y: -5 }}
        className="hidden md:flex absolute right-24 lg:right-60 bottom-20
        w-18 h-18 lg:w-20 lg:h-20 rounded-full bg-white border border-white
        shadow-md items-center justify-center text-xs lg:text-sm font-medium cursor-pointer
        hover:bg-black hover:text-white transition-all duration-300"
      >
        Travel
      </motion.div>

      {/* MAIN CONTENT */}
      <div className="relative z-10 flex flex-col items-center text-center pt-20 sm:pt-28 lg:pt-16">

        {/* HEADING */}
        <motion.h1
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
          className="text-4xl sm:text-5xl md:text-7xl lg:text-[100px]
          font-black leading-tight lg:leading-none text-black"
        >
          Explore Latest <br /> Articles
        </motion.h1>

        {/* SUBSCRIBE CARD */}
        <motion.div
          initial={{ opacity: 0, y: 120 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.5 }}
          className="mt-10 sm:mt-14 bg-white rounded-[28px] sm:rounded-[40px]
          shadow-xl px-5 sm:px-8 lg:px-10 py-7 sm:py-9
          w-full max-w-sm sm:max-w-lg lg:max-w-xl"
        >

          {/* CARD TITLE */}
          <motion.h2
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="text-xl sm:text-2xl lg:text-3xl font-bold text-black text-center"
          >
            Subscribe Our Weekly Newsletter
          </motion.h2>

          {/* DESCRIPTION */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="text-gray-600 mt-4 text-sm sm:text-base leading-relaxed text-center"
          >
            Regular updates ensure that readers have access to
            fresh perspectives, making Poster a must-read.
          </motion.p>

          {/* INPUT AREA */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2 }}
            className="mt-7 flex flex-col sm:flex-row items-center gap-3
            border border-gray-200 rounded-2xl sm:rounded-full
            px-2 py-2"
          >

            <input
              type="email"
              placeholder="Email address"
              className="flex-1 w-full bg-transparent outline-none
              px-4 py-3 text-sm sm:text-base text-gray-700"
            />

            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.95 }}
              className="bg-black text-white px-6 py-3 rounded-full
              text-sm sm:text-base font-medium w-full sm:w-auto
              hover:bg-gray-800 transition-all duration-300"
            >
              Submit →
            </motion.button>

          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;