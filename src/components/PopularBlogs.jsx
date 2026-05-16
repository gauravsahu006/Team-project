import React from "react";
import CardSection from "./CardSection";
import { PopularBlogsData } from "../data/data";
import { motion } from "motion/react"


const PopularBlogs = () => {
  return (
    <motion.section
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      viewport={{ once: true, amount: 0.2 }}
      className="px-6 py-16 bg-white">

      <h1 className="text-4xl font-bold mb-10">
        Popular Blogs
      </h1>

      <CardSection data={PopularBlogsData} />

    </motion.section>
  );
};

export default PopularBlogs;