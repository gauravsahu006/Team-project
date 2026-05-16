import React from "react";
import { motion } from "motion/react";
import Navbar from "../components/Navbar";
import BlogHero from "../components/BlogHero";
import Footer from "../components/Footer";
import toast from "react-hot-toast";
import contactImg from "../assets/image/img2.webp";


const About = () => {

  const onSubmit = async (event) => {
    event.preventDefault();

    const formData = new FormData(event.target);

    formData.append("access_key", "5c0a92c1-9264-442e-b8e5-2c5aa506d89b");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });

      const data = await response.json();

      if (data.success) {
       toast.success("Message sent successfully!");
        event.target.reset();
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.message)
    }
  };

  return (
    <>
      <Navbar />

      <BlogHero title="Contact" />

      {/* Contact Section */}
      <section className="w-full bg-[#f5f5f5] px-4 sm:px-6 lg:px-10 py-16 overflow-hidden">

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">

          {/* Left Image */}
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="overflow-hidden rounded-[20px]"
          >
            <img
              src="https://cdn.prod.website-files.com/67e3729b44ee2c7facac306b/67e7f71fccfeae57d6431cbe_thumb-5-p-2000.webp"
              alt="contact"
              className="w-full h-100 md:h-145 object-cover rounded-[20px] hover:scale-105 duration-500"
            />
          </motion.div>

          {/* Right Content */}
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >

            <p className="text-lg md:text-xl font-medium text-black leading-8">
              Keeping you informed and
              <br />
              entertained since 2021
            </p>

            <h1 className="text-4xl sm:text-5xl lg:text-4xl font-bold mt-6 leading-tight">
              Let's get you connected
            </h1>

            {/* Form */}
            <form
              onSubmit={onSubmit}
              className="mt-4 space-y-6">

              {/* Name */}
              <div>
                <label className="block mb-1 text-lg font-medium">
                  Name
                </label>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                  <input
                    name="name" required
                    type="text"
                    placeholder="First Name"
                    className="w-full border border-gray-300 rounded-xl px-5 py-3 outline-none focus:border-black transition"
                  />

                  <input
                    name="name" required
                    type="text"
                    placeholder="Last Name"
                    className="w-full border border-gray-300 rounded-xl px-5 py-3 outline-none focus:border-black transition"
                  />

                </div>
              </div>

              {/* Email */}
              <div>
                <label className="block mb-1 text-lg font-medium">
                  Email
                </label>

                <input
                  name="email" required
                  type="email"
                  placeholder="Email address"
                  className="w-full border border-gray-300 rounded-xl px-5 py-3 outline-none focus:border-black transition"
                />
              </div>

              {/* Message */}
              <div>
                <label className="block mb-1 text-lg font-medium">
                  Message
                </label>

                <textarea
                  name="message" required
                  rows="4"
                  placeholder="Enter your message"
                  className="w-full border border-gray-300 rounded-2xl px-5 py-3 outline-none focus:border-black transition resize-none"
                ></textarea>
              </div>

              {/* Button */}
              <motion.button
                type="submit"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-black text-white px-6 py-3 rounded-full text-sm font-semibold hover:bg-white hover:text-black border border-black transition duration-300 cursor-pointer"
              >
                Send Message →
              </motion.button>

            </form>

          </motion.div>

        </div>

      </section>

      <Footer />
    </>
  );
};

export default About;