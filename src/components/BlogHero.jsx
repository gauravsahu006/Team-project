import React from "react";
import { motion } from "motion/react";
import {
  RiUser3Line,
  RiCalendar2Line,
  RiTimeLine,
} from "@remixicon/react";

const BlogHero = ({ data, title }) => {
  return (
    <section className="relative overflow-hidden bg-[#f6f3ff] px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-20">

      {/* Background Circle Left */}
      <div className="absolute -left-32 top-20 w-55 sm:w-[320px] h-55 sm:h-80 bg-white/40 rounded-full"></div>

      {/* Background Circle Right */}
      <div className="absolute -right-32 top-20 w-55 sm:w-[320px] h-55 sm:h-80 bg-white/40 rounded-full"></div>

      {/* Main Content */}
      <motion.div
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true, amount: 0.3 }}
        className="relative max-w-6xl mx-auto text-center bg-[#f5f0ff]
        rounded-3xl sm:rounded-[30px]
        px-5 sm:px-10 lg:px-20
        py-12 sm:py-16 lg:py-20"
      >

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, scale: 0.85 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="text-5xl sm:text-4xl md:text-5xl lg:text-7xl 
          font-black text-black leading-tight max-w-5xl mx-auto"
        >
          {data?.title || title}
        </motion.h1>

        {/* Only show metadata if data exists */}
        {data && (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            viewport={{ once: true }}
            className="flex flex-wrap items-center justify-center
            gap-4 sm:gap-6 lg:gap-10
            mt-8 sm:mt-10 text-gray-700 "
          >

            <div className="flex items-center gap-2">
              <RiUser3Line />
              <span>Courtney Henry</span>
            </div>

            <div className="flex items-center gap-2">
              <RiCalendar2Line />
              <span>{data.date}</span>
            </div>

            <div className="flex items-center gap-2">
              <RiTimeLine />
              <span>{data.time}</span>
            </div>

          </motion.div>
        )}

      </motion.div>
    </section>
  );
};

export default BlogHero;