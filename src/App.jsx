import React from "react";
import { Routes, Route } from "react-router-dom";

import Blog from "./components/Blog";
import Feature from "./components/Feature";
import PopularBlogs from "./components/PopularBlogs";
import AboutWord from "./components/AboutWord";
import Footer from "./components/Footer";
import BlogDetails from "./components/BlogDetails";
import AboutWordDetails from "./components/AboutWordDetails";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import Explore from "./components/Explore";
import Page3 from "./components/Page3";
import ExploreCard from "./components/ExploreCard";
import ScrollTop from "./components/ScrollTop";

// Pages
import Articles from "./pages/Articles";
import Categories from "./pages/Categories";
import About from "./pages/About";
import Contact from "./pages/Contact";

// Home Page
const Home = () => {
  return (
    <>
      <Navbar />

      <HeroSection />

      <Blog />

      <Explore />

      <Feature />

      <Page3 />

      <PopularBlogs />

      <AboutWord />

      <Footer />
    </>
  );
};

const App = () => {
  return (
  <>
    <ScrollTop/>

    <Routes>

      {/* Home */}
      <Route path="/" element={<Home />} />

      {/* Navbar Pages */}
      <Route path="/articles" element={<Articles />} />

      <Route path="/categories" element={<Categories />} />

      <Route path="/about" element={<About />} />

      <Route path="/contact" element={<Contact/>} />


      {/* Other Pages */}
      <Route path="/blog-details/:id" element={<BlogDetails />} />

      <Route path="/about-word" element={<AboutWordDetails />} />

      <Route path="/explore-card" element={<ExploreCard />} />

    </Routes>
    </>
  );
};

export default App;