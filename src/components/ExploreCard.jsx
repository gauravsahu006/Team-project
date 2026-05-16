import React from 'react'
import Footer from './Footer'
import CardSection from "./CardSection";
import { ExerciseData } from "../data/data";
import Navbar from './Navbar';

const ExploreCard = () => {
  return (
    <div>
      <Navbar />
      <div className='px-6 py-20'>
      <CardSection data={ExerciseData} />
      </div>
      <Footer />
    </div>
  )
}

export default ExploreCard
