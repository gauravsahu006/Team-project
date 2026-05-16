import React from "react";
import CardSection from "./CardSection";
import { featureData } from "../data/data";
import { motion } from "motion/react"

const Feature = () => {
  return (
    <motion.section
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      viewport={{ once: true, amount: 0.2 }}
      className="px-6 py-16 bg-white">

      <h1 className="text-5xl font-bold mb-10">
        Featured Blogs
      </h1>

      <CardSection data={featureData} />

    </motion.section>
  );
};

export default Feature;