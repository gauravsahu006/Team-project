import React from "react";
import { useParams } from "react-router-dom";
import Footer from "./Footer";
import { motion } from "motion/react"

import {
  cardData,
  featureData,
  PopularBlogsData,
  ExerciseData,
} from "../data/data";
import Navbar from "./Navbar";
import BlogHero from "./BlogHero";

const BlogDetails = () => {
  const { id } = useParams();

  // Merge all blog data
  const allBlogs = [
    ...cardData,
    ...featureData,
    ...PopularBlogsData,
    ...ExerciseData,
  ];

  // Find clicked blog
  const blog = allBlogs.find(
    (item) => item.id === Number(id)
  );

  if (!blog) {
    return (
      <div className="min-h-screen flex items-center justify-center text-2xl font-semibold">
        Blog not found
      </div>
    );
  }

  return (
    <div>
      <Navbar />
      <BlogHero data={blog}/>

      <div className="bg-[#f5f5f5] w-full min-h-screen pt-10">

        {/* Main Container */}
        <div

          className=" w-full mx-auto bg-white  shadow-sm overflow-hidden">

          {/* Hero Image */}
          <div className="p-1 sm:p-2 md:p-6">
            <img
              src={blog.img}
              alt={blog.title}
              className="w-full h-62 sm:h-100 md:h-157 object-cover rounded-3xl"
            />
          </div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true, amount: 0.2 }}
            className="px-5 sm:px-8 md:px-32 pb-12">


            {/* Intro Paragraph */}
            <p className="mt-8 text-gray-600 leading-6 text-sm sm:text-base">
              Is easy movement them, for harder your in duty the except when of
              interfaces had is screen state be accuse own set the creating how
              have him, on the into authentic but funds time a would follow go
              sort to seemed uninitiated morning the distressed a encouraged
              because affected.
            </p>

            {/* Section */}
            <div className="mt-12">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
                Insights and Strategies
              </h2>

              <p className="mt-5 text-gray-600 leading-6 text-sm sm:text-base">
                Follow the to may with declaration has if of make called dad
                menagers ventilian him, they the made story immune theory is
                reported and beginning for build been did the all in head we
                harmonics.
              </p>

              {/* Bullet Points */}
              <ul className="mt-6 space-y-4">
                <li className="flex gap-3 text-gray-700">
                  <span className="text-black font-bold">•</span>
                  Intention or rival they over their the all of these objects switching.
                </li>

                <li className="flex gap-3 text-gray-700">
                  <span className="text-black font-bold">•</span>
                  Sign seemed business were for world mad in roasted then.
                </li>

                <li className="flex gap-3 text-gray-700">
                  <span className="text-black font-bold">•</span>
                  Work opposite don't the odd expenses has high replies as and a honour.
                </li>

                <li className="flex gap-3 text-gray-700">
                  <span className="text-black font-bold">•</span>
                  Finds tired title scale necessary orthographic what though.
                </li>
              </ul>

              <p className="mt-8 text-gray-600 leading-6 text-sm sm:text-base">
                Stay updated with the latest industry trends, learn from
                real-world case studies, and discover innovative approaches to
                grow your brand and reach your business goals.
              </p>
            </div>

            {/* Quote Box */}
            <div className="mt-10 bg-purple-100 border-l-4 border-purple-500 rounded-2xl p-6">
              <p className="text-gray-800 text-lg italic leading-6">
                “It always seems impossible until it's done. Every goal begins as
                a daunting challenge, yet persistence and faith have a way of
                transforming dreams into reality.”
              </p>

              <h4 className="mt-4 font-semibold text-gray-900">
                — Nelson Mandela
              </h4>
            </div>

            {/* Another Section */}
            <div className="mt-14">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
                As have to Achieves Always People
              </h2>

              <p className="mt-5 text-gray-600 leading-6 text-sm sm:text-base">
                Fresh proper didn't how the of such that a ill for to yet between
                them. Last his process you so dissolve it was advised is that all
                me much order in the being and but mild doesn't attentive never
                but and the and to completely salesman had have and plan
                subjective was hometown because to be onto loyalty.
              </p>

              {/* Middle Image */}
              <div className="mt-10">
                <img
                  src={blog.img}
                  alt="blog"
                  className="w-full h-55 sm:h-87 md:h-112 object-cover rounded-3xl"
                />
              </div>

              <p className="text-center text-gray-500 text-sm mt-3">
                Rent quite and working live initial copy on.
              </p>
            </div>

            {/* Second Quote */}
            <div className="mt-10 bg-purple-100 border-l-4 border-purple-500 rounded-2xl p-6">
              <p className="text-gray-800 text-lg italic leading-6">
                “Your work is going to fill a large part of your life, and the
                only way to be truly satisfied is to do what you believe is great
                work.”
              </p>

              <h4 className="mt-4 font-semibold text-gray-900">
                — Steve Jobs
              </h4>
            </div>

            {/* Last Section */}
            <div className="mt-14">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
                The Fixed Enormity, This Thousands Turner
              </h2>

              <p className="mt-5 text-gray-600 leading-6 text-sm sm:text-base">
                The classes and usefulness, his ticketing service, what something
                is bear extended had sooner sort we'd one possible the feel by.
                Discover thoughtful insights and practical strategies designed to
                help individuals and businesses succeed in a rapidly changing
                digital world.
              </p>
            </div>

          </motion.div>
        </div>
      </div>
       {/* Footer */}
        <Footer />
    </div>
  );
};

export default BlogDetails;