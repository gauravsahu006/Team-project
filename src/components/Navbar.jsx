import React, { useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [toogle, setToogle] = useState(false);
  const [pagesOpen, setPagesOpen] = useState(false);

  const pagesLinks = [
    "Blog Single",
    "Style Guide",
    "Licenses",
    "Changelog",
    "404 Page",
    "Password Protected",
  ];

  return (
    <nav className="w-full text-black bg-[#f5f1ff] relative z-50">

      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <Link to="/">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="text-3xl font-bold tracking-wide cursor-pointer"
          >
            Wordmark
          </motion.div>
        </Link>

        {/* Desktop Menu */}
        <motion.ul
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="hidden md:flex gap-8 text-sm font-medium items-center"
        >

          <Link to="/articles" className="hover:text-gray-600 transition">
            Articles
          </Link>

          <Link to="/categories" className="hover:text-gray-600 transition">
            Categories
          </Link>

          <Link to="/about" className="hover:text-gray-600 transition">
            About
          </Link>

          {/* Pages Dropdown */}
          <li className="relative group cursor-pointer">

            <div className="flex items-center justify-center gap-1 hover:text-gray-600 transition">
              Pages
            </div>

            <div className="absolute top-10 left-0 z-50 w-60 rounded-3xl bg-white shadow-2xl border border-gray-100 p-4 opacity-0 invisible translate-y-4 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 transition-all duration-300">

              <ul className="flex flex-col gap-1">

                {pagesLinks.map((item, index) => (
                  <li
                    key={index}
                    className="px-4 py-3 rounded-xl hover:bg-[#f5f1ff] transition cursor-pointer"
                  >
                    {item}
                  </li>
                ))}

              </ul>
            </div>
          </li>
        </motion.ul>

        {/* Contact Button */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="hidden md:flex"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="border border-white bg-white hover:bg-black hover:text-white transition px-4 py-2 rounded-full font-medium text-sm duration-300"
          >
            <Link to="/contact" >
              Contact →
            </Link>

          </motion.button>
        </motion.div>

        {/* Mobile Menu Button */}
        <motion.button
          whileTap={{ scale: 0.9 }}
          className="md:hidden"
          onClick={() => setToogle(!toogle)}
        >
          {toogle ? <X size={30} /> : <Menu size={30} />}
        </motion.button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {toogle && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4 }}
            className="md:hidden bg-white text-black px-6 overflow-hidden"
          >

            <motion.ul className="flex flex-col gap-4 text-lg font-medium pt-5 pb-6">

              {[
                { name: "Home", path: "/" },
                { name: "Articles", path: "/articles" },
                { name: "Categories", path: "/categories" },
                { name: "About", path: "/about" },
              ].map((item, index) => (

                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                >

                  <Link
                    to={item.path}
                    onClick={() => setToogle(false)}
                    className="hover:text-gray-500 transition"
                  >
                    {item.name}
                  </Link>

                </motion.li>
              ))}

              {/* Mobile Pages Dropdown */}
              <motion.li
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
                className="cursor-pointer"
              >

                <div
                  onClick={() => setPagesOpen(!pagesOpen)}
                  className="flex items-center justify-between hover:text-gray-500"
                >
                  <span>Pages</span>

                  <motion.div
                    animate={{ rotate: pagesOpen ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <ChevronDown size={20} />
                  </motion.div>
                </div>

                {/* Mobile Dropdown */}
                <AnimatePresence>
                  {pagesOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >

                      <ul className="mt-4 ml-4 flex flex-col gap-3 text-base text-gray-700">

                        {pagesLinks.map((item, index) => (
                          <li
                            key={index}
                            className="hover:text-black transition"
                          >
                            {item}
                          </li>
                        ))}

                      </ul>
                    </motion.div>
                  )}
                </AnimatePresence>

              </motion.li>

            </motion.ul>

            {/* Mobile Button */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="pb-6"
            >
              <Link
                to="/contact"
                onClick={() => setToogle(false)}
                className="w-full block text-center bg-black text-white py-3 rounded-full font-medium hover:scale-[1.02] duration-300"
              >
                Contact →
              </Link>
            </motion.div>

          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;