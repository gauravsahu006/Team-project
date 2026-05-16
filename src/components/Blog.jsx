import React from "react";
import CardSection from "./CardSection";
import { useNavigate } from "react-router-dom";
import { cardData } from "../data/data";
import mainImg from "../assets/image/img2.webp"
import { RiCalendar2Line, RiTimeLine, RiUser3Line } from "@remixicon/react";
import { motion } from "motion/react"

const Blog = () => {

  const navigate = useNavigate();

  return (
    <motion.section
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      viewport={{ once: true, amount: 0.2 }}
      className="px-6 py-16 bg-[#f5f5f5]">



      {/* My Responsive Design */}
      <div className="mb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">

          {/* Left Image */}
          <div className="w-full overflow-hidden rounded-[20px] group cursor-pointer">
            <img
              onClick={() => navigate(`/blog-details/1`)}
              src={mainImg}
              alt="Blog"
              className="w-full h-75 sm:h-105 md:h-110 object-cover rounded-[20px] transition-transform duration-500 group-hover:scale-110"
            />
          </div>

          {/* Right Content */}
          <div className="flex flex-col justify-center">

            <h1 className="text-4xl sm:text-5xl lg:text-4xl font-bold leading-tight tracking-tight text-black">
              Boost your online sales with these top conversion strategies
            </h1>

            <p className="mt-6 text-gray-700 text-lg leading-7 max-w-2xl">
              Is easy movement them, for harder your a in duty the except when
              of interfaces had is screen state be accuse own set the creating
              how have him, on the into authentic.
            </p>

            {/* Meta Info */}
            <div className="mt-8 flex flex-wrap items-center gap-6 text-gray-800 text-lg font-medium">

              <div className="flex items-center gap-2">
                <span><RiUser3Line /></span>
                <span>Courtney Henry</span>
              </div>

              <div className="flex items-center gap-2">
                <span><RiCalendar2Line /></span>
                <span>April 15, 2025</span>
              </div>

              <div className="flex items-center gap-2">
                <span><RiTimeLine /></span>
                <span>2 min read</span>
              </div>
            </div>

            {/* Button */}
            <div className="mt-14">
              <button
                onClick={() => navigate("/blog-details")}
                className="bg-black text-white px-7 py-3 rounded-full text-sm font-semibold flex items-center gap-3  transition duration-300 hover:bg-white hover:text-black cursor-pointer">
                Read more →
              </button>
            </div>

          </div>
        </div>
      </div>

      {/* Your Existing Card Section */}
      <CardSection data={cardData} />

    </motion.section>
  );
};

export default Blog;