import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaTwitter,
} from "react-icons/fa";

import { ArrowRight } from "lucide-react";
import { motion } from "motion/react"

export default function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="bg-[#f5f0ff] bg-[radial-gradient(circle,rgba(120,81,255,0.12)_1px,transparent_1px)] bg-size-[18px_18px] px-5 py-5 sm:px-8 lg:px-10 overflow-hidden">

      {/* Top */}
      <div className="flex flex-col gap-14 lg:flex-row lg:justify-between">

        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="max-w-2xl">
          <h1 className="mb-8 text-4xl font-bold text-black sm:text-4xl lg:text-3xl">
            Wordmark
          </h1>

          <h2 className="max-w-xl text-3xl font-bold leading-tight text-black sm:text-4xl lg:text-2xl">
            Subscribe Our Weekly Newsletter
          </h2>

          <p className="mt-5 max-w-sm text-base leading-5 text-black/80 sm:text-sm">
            Regular updates ensure that readers have access to fresh
            perspectives, making Poster a must-read.
          </p>

          {/* Subscribe Box */}
          <form
            className="mt-8 flex w-full max-w-xl flex-col gap-3 rounded-3xl bg-white p-2 shadow-sm sm:flex-row sm:items-center sm:rounded-full"
          >
            <input
              type="email"
              placeholder="Email address"
              className="w-full rounded-full px-4 py-3 text-base outline-none"
            />

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-full bg-black px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-200 hover:text-black sm:w-auto cursor-pointer"
            >
              Submit
              <ArrowRight size={18} />
            </button>
          </form>
        </motion.div>

        {/* Right Side */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="grid grid-cols-3 gap-8 sm:gap-12 lg:gap-20">

          {/* Pages */}
          <div>
            <h3 className="mb-6 text-xl font-bold text-black sm:text-2xl">
              Pages
            </h3>

            <ul className="space-y-4">
              <li>
                <a href="#" className="text-sm sm:text-base text-black hover:opacity-70">
                  Articles
                </a>
              </li>

              <li>
                <a href="#" className="text-sm sm:text-base text-black hover:opacity-70">
                  Categories
                </a>
              </li>

              <li>
                <a href="#" className="text-sm sm:text-base text-black hover:opacity-70">
                  About us
                </a>
              </li>

              <li>
                <a href="#" className="text-sm sm:text-base text-black hover:opacity-70">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Utility */}
          <div>
            <h3 className="mb-6 text-xl font-bold text-black sm:text-2xl">
              Utility
            </h3>

            <ul className="space-y-4">
              <li>
                <a href="#" className="text-sm sm:text-base text-black hover:opacity-70">
                  Style guide
                </a>
              </li>

              <li>
                <a href="#" className="text-sm sm:text-base text-black hover:opacity-70">
                  Licenses
                </a>
              </li>

              <li>
                <a href="#" className="text-sm sm:text-base text-black hover:opacity-70">
                  Changelog
                </a>
              </li>

              <li>
                <a href="#" className="text-sm sm:text-base text-black hover:opacity-70">
                  404 Page
                </a>
              </li>
            </ul>
          </div>

          {/* Follow */}
          <div>
            <h3 className=" mb-6 text-xl font-bold text-black sm:text-2xl">
              Follow
            </h3>

            {/* Mobile = Row | Desktop = Column */}
            <div className="flex flex-col gap-4 lg:flex-col">
              <a
                href="#"
                className="text-2xl text-black transition hover:-translate-y-1"
              >
                <FaLinkedinIn />
              </a>

              <a
                href="#"
                className="text-2xl text-black transition hover:-translate-y-1"
              >
                <FaTwitter />
              </a>

              <a
                href="#"
                className="text-2xl text-black transition hover:-translate-y-1"
              >
                <FaInstagram />
              </a>

              <a
                href="#"
                className="text-2xl text-black transition hover:-translate-y-1"
              >

                <FaFacebookF />
              </a>
            </div>
          </div>

        </motion.div>
      </div>

      {/* Bottom */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        viewport={{ once: true }}
        className="mt-25 flex flex-col items-center justify-between gap-4 border-t border-black/10 pt-8 text-center md:flex-row">

        <p className="text-sm text-black sm:text-base">
          Designed by{" "}
          <a href="#" className="underline">
            Mavenflow
          </a>
        </p>

        <p className="text-sm text-black sm:text-base">
          ©Blogcraft. All rights reserved.
        </p>

        <p className="text-sm text-black sm:text-base">
          Powered by{" "}
          <a href="#" className="underline">
            Webflow
          </a>
        </p>
      </motion.div>
    </motion.footer>
  );
}