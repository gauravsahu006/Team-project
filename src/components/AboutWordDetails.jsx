import React from "react";
import { motion } from "motion/react";

import AboutImg from "../assets/image/aboutImg.webp";
import AboutImg2 from "../assets/image/aboutImg2.webp";
import AboutImg3 from "../assets/image/aboutImg3.webp";

import { teamData } from "../data/data";
import { RiLinkedinBoxFill } from "@remixicon/react";
import Footer from "./Footer";
import Navbar from "./Navbar";
import BlogHero from "./BlogHero";

const AboutWordDetails = () => {
  return (
    <div>
      <Navbar/>
       <BlogHero
        title="About us"
      />
      <section className="w-full bg-[#f5f5f5] px-7 py-12 sm:px-6 lg:px-12">
        <div className="mb-15 mx-auto max-w-7xl">

          {/* ================= TOP HERO SECTION ================= */}
          <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">

            <motion.h2
              initial={{ opacity: 0, x: -80 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true, amount: 0.4 }}
              className="max-w-xl text-3xl font-bold leading-tight sm:text-5xl"
            >
              About us and why we write for you?
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, x: 80 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              viewport={{ once: true, amount: 0.4 }}
              className="max-w-md text-sm leading-7 text-gray-600 sm:text-base"
            >
              Where technology meets lifestyle and business insights.
              Our blog is dedicated to delivering the latest trends,
              informative articles, and expert opinions on a diverse
              range of topics.
            </motion.p>
          </div>

          {/* Hero Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true, amount: 0.3 }}
            className="mt-10 overflow-hidden rounded-[30px]"
          >
            <img
              src={AboutImg}
              alt="About"
              className="h-62 w-full object-cover sm:h-100 lg:h-145"
            />
          </motion.div>

          {/* ================= CENTER TEXT ================= */}
          <motion.div
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true, amount: 0.4 }}
            className="mx-auto mt-20 max-w-5xl text-center"
          >
            <h3 className="text-3xl font-bold leading-tight sm:text-5xl">
              Our dedicated team of writers are committed to delivering
              you fresh articles to keep you informed.
            </h3>
          </motion.div>

          {/* ================= FEATURE CARDS ================= */}
          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: "Health and wellness",
                icon: "⌘",
              },
              {
                title: "Latest advancements",
                icon: "✦",
              },
              {
                title: "Range of topics",
                icon: "◎",
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true, amount: 0.3 }}
                className="rounded-3xl border border-gray-300 bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="mb-5 text-xl">{item.icon}</div>

                <h4 className="mb-3 text-lg font-semibold">
                  {item.title}
                </h4>

                <p className="text-sm leading-6 text-gray-500">
                  Stay updated and be a part of our growing community.
                </p>
              </motion.div>
            ))}
          </div>

          {/* ================= TYPING LETTERS SECTION ================= */}
          <div className="mt-24 grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center">

            <motion.div
              initial={{ opacity: 0, x: -100 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true, amount: 0.3 }}
              className="overflow-hidden rounded-[30px]"
            >
              <img
                src={AboutImg2}
                alt="Team"
                className="h-80 w-full object-cover sm:h-125"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 100 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true, amount: 0.3 }}
            >
              <p className="max-w-md text-sm leading-7 text-gray-600 sm:text-base">
                Our team of passionate writers and creators work
                tirelessly to deliver articles that spark curiosity.
              </p>

              <h3 className="mt-10 text-4xl font-bold leading-tight sm:text-5xl">
                Typing letters <br /> since 2021
              </h3>

              <p className="mt-8 max-w-lg text-sm leading-7 text-gray-500 sm:text-base">
                We’re passionate about pushing the boundaries of
                creativity and technology.
              </p>

              <button className="mt-10 rounded-full bg-black px-7 py-4 text-sm font-medium text-white transition hover:bg-gray-800">
                Explore our articles →
              </button>
            </motion.div>
          </div>

          {/* ================= OUR STORY ================= */}
          <div className="mt-32 grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center">

            <motion.div
              initial={{ opacity: 0, x: -80 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true, amount: 0.4 }}
            >
              <h2 className="mb-8 text-4xl font-bold sm:text-5xl">
                Our Story
              </h2>

              <div className="space-y-6 text-sm leading-7 text-gray-600 sm:text-base">
                <p>
                  We’re passionate about pushing the boundaries of
                  creativity and technology.
                </p>

                <p>
                  Our team of passionate writers and creators work
                  tirelessly to deliver articles that spark curiosity.
                </p>

                <p>
                  Our blog is designed to inspire and educate,
                  offering deep dives into design practical solutions
                  for real-world challenges.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 80 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true, amount: 0.4 }}
              className="overflow-hidden rounded-[30px]"
            >
              <img
                src={AboutImg3}
                alt="Story"
                className="h-80 w-full object-cover sm:h-125"
              />
            </motion.div>
          </div>

          {/* ================= TEAM SECTION ================= */}
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true, amount: 0.4 }}
            className="mx-auto mt-28 max-w-4xl text-center"
          >
            <h3 className="text-3xl font-bold leading-tight sm:text-5xl">
              Creative team behind our engaging blog
            </h3>
          </motion.div>

          {/* Team Grid */}
          <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {teamData.map((member, index) => (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, y: 80 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true, amount: 0.3 }}
                className="relative rounded-3xl border border-gray-300 bg-white p-6 text-center transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="absolute right-5 top-5 text-xs font-bold">
                  <RiLinkedinBoxFill />
                </div>

                <div className="mx-auto mb-5 h-20 w-20 overflow-hidden rounded-full">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="h-full w-full object-cover"
                  />
                </div>

                <h4 className="text-lg font-semibold">
                  {member.name}
                </h4>

                <p className="mt-2 text-sm text-gray-500">
                  {member.role}
                </p>
              </motion.div>
            ))}
          </div>

        </div>
      </section>
      <Footer />
    </div>
  );
};

export default AboutWordDetails;