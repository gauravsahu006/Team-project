import React from "react";
import Navbar from "../components/Navbar";
import BlogHero from "../components/BlogHero";
import Blog from "../components/Blog";
import Footer from "../components/Footer";

const Articles = () => {
  return (
    <>
      <Navbar />

      <BlogHero
        title="Articles"
      />

      <Blog />

      <Footer />
    </>
  );
};

export default Articles;