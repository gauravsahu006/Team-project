import React from "react";
import { motion } from "motion/react";

const Page3 = () => {
  return (
    <section className="w-full bg-[#ececec] px-4 sm:px-6 lg:px-8 py-8 sm:py-12 overflow-hidden">

      <motion.div
        initial={{ opacity: 0, y: 100 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9 }}
        viewport={{ once: true, amount: 0.2 }}
        className="relative max-w-7xl mx-auto overflow-hidden
        rounded-[28px] sm:rounded-[40px]
        bg-linear-to-b from-[#f7f4ff] to-[#e7e0ff]
        px-5 sm:px-10 lg:px-16
        py-16 sm:py-24 lg:py-32"
      >

        {/* DOT BACKGROUND */}
        <div className="absolute inset-0 opacity-40 
        bg-[radial-gradient(#d8cfff_1px,transparent_1px)] 
        background-size-[14px_14px]" />

        {/* LEFT SHAPE */}
        <motion.div
          initial={{ opacity: 0, x: -100 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="absolute left-0 bottom-0 
          w-40 sm:w-64 lg:w-105
          h-40 sm:h-64 lg:h-105
          bg-white/30"
          style={{
            clipPath: "polygon(0 100%, 100% 100%, 40% 0)",
          }}
        />

        {/* RIGHT SHAPE */}
        <motion.div
          initial={{ opacity: 0, x: 100 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="absolute right-0 bottom-0 
          w-40 sm:w-64 lg:w-105
          h-40 sm:h-64 lg:h-105
          bg-white/30"
          style={{
            clipPath: "polygon(0 100%, 100% 100%, 60% 0)",
          }}
        />

        {/* LEFT IMAGES */}
        <div className="hidden sm:flex absolute left-3 md:left-8 lg:left-10 top-12 lg:top-20 flex-col gap-8 lg:gap-14 z-10">

          <motion.img
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.08 }}
            src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200"
            alt=""
            className="w-14 h-14 md:w-18 md:h-18 lg:w-20 lg:h-20
            rounded-full object-cover border-4 border-white"
          />

          <motion.img
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.08 }}
            src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=200"
            alt=""
            className="w-18 h-18 md:w-22 md:h-22 lg:w-24 lg:h-24
            rounded-full object-cover ml-8 md:ml-12 lg:ml-14
            border-4 border-white"
          />

          <motion.img
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.08 }}
            src="https://images.unsplash.com/photo-1504593811423-6dd665756598?q=80&w=200"
            alt=""
            className="w-18 h-18 md:w-22 md:h-22 lg:w-24 lg:h-24
            rounded-full object-cover ml-16 md:ml-24 lg:ml-28
            border-4 border-white"
          />
        </div>

        {/* RIGHT IMAGES */}
        <div className="hidden sm:flex absolute right-3 md:right-8 lg:right-10 top-12 lg:top-20 flex-col gap-8 lg:gap-14 items-end z-10">

          <motion.img
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.08 }}
            src="https://images.unsplash.com/photo-1521119989659-a83eee488004?q=80&w=200"
            alt=""
            className="w-14 h-14 md:w-18 md:h-18 lg:w-20 lg:h-20
            rounded-full object-cover border-4 border-white"
          />

          <motion.img
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.08 }}
            src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200"
            alt=""
            className="w-18 h-18 md:w-22 md:h-22 lg:w-24 lg:h-24
            rounded-full object-cover mr-8 md:mr-12 lg:mr-14
            border-4 border-white"
          />

          <motion.img
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.08 }}
            src="https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=200"
            alt=""
            className="w-18 h-18 md:w-22 md:h-22 lg:w-24 lg:h-24
            rounded-full object-cover mr-16 md:mr-24 lg:mr-28
            border-4 border-white"
          />
        </div>

        {/* CONTENT */}
        <div className="relative z-20 flex flex-col items-center text-center max-w-4xl mx-auto">

          {/* HEADING */}
          <motion.h1
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true, amount: 0.4 }}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl
            font-black text-black leading-tight"
          >
            Stay informed with our latest news and updates.
          </motion.h1>

          {/* DESCRIPTION */}
          <motion.p
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true, amount: 0.4 }}
            className="mt-5 sm:mt-6 text-gray-700
            text-sm sm:text-base md:text-lg lg:text-xl
            leading-relaxed max-w-2xl"
          >
            Get breaking news and curated stories delivered to your inbox every
            day. Be the first to know what’s happening around the world.
          </motion.p>

          {/* INPUT BOX */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 60 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true, amount: 0.3 }}
            whileHover={{ scale: 1.01 }}
            className="mt-8 sm:mt-10 bg-white shadow-xl
            rounded-2xl sm:rounded-full
            p-2 flex flex-col sm:flex-row items-center gap-3 sm:gap-0
            w-full max-w-2xl"
          >

            <input
              type="email"
              placeholder="Email address"
              className="flex-1 w-full bg-transparent outline-none
              px-4 sm:px-6 py-3 text-sm sm:text-base rounded-full"
            />

            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.95 }}
              className="bg-black text-white
              px-6 sm:px-8 py-3 rounded-full
              text-sm sm:text-base font-semibold
              w-full sm:w-auto"
            >
              Submit Now →
            </motion.button>

          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default Page3;