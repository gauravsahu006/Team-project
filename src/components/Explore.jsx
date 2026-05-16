import React from "react";
import { motion } from "motion/react";
import { categories } from "../data/data";
import { useNavigate } from "react-router-dom";

const Explore = () => {

  const navigate = useNavigate();

  return (
    <div className="w-full min-h-screen bg-[#f3f3f3] px-6 md:px-12 lg:px-6 py-16">

      {/* Heading */}
      <motion.h1
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true, amount: 0.4 }}
        className="text-4xl md:text-5xl font-black text-center text-black"
      >
        Explore Categories
      </motion.h1>

      {/* Categories Grid */}
      <div className="mt-16 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-8 gap-6">

        {categories.map((item, index) => (

          <motion.div
            key={index}
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.7,
              delay: index * 0.08,
            }}
            viewport={{ once: true, amount: 0.2 }}
            onClick={() => navigate("/explore-card")}
            className="flex flex-col items-center cursor-pointer"
          >

            {/* Image */}
            <div className="w-34 h-34 rounded-2xl overflow-hidden bg-white shadow-sm group">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover transition duration-300 group-hover:scale-110"
              />
            </div>

            {/* Title */}
            <h2 className="mt-4 text-[15px] font-semibold text-black text-center">
              {item.title}
            </h2>

          </motion.div>

        ))}

      </div>

    </div>
  );
};

export default Explore;