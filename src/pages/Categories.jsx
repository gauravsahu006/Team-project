import React from "react";
import Navbar from "../components/Navbar";
import BlogHero from "../components/BlogHero";
import Explore from "../components/Explore";
import Footer from "../components/Footer";

const Categories = () => {
  return (
    <>
      <Navbar />

      <BlogHero
        title="Categories"
      />

      <Explore />

      <Footer />
    </>
  );
};

export default Categories;