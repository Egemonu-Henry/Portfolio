"use client"
import React, { useEffect } from 'react'
import Hero from './Hero/Hero'
import Services from './Service/Services'
import Resume from './Resume/Resume'
import Project from './Project/Project'
import Skill from './Skills/Skill'
import Contact from './Contacts/Contact'

import AOS from 'aos';
import 'aos/dist/aos.css'; // Import AOS styles
 

const Home = () => {

  useEffect(() => {
    AOS.init({
      // Global settings:
      duration: 1000, // Animation duration in milliseconds
      once: false,    // Whether animation should happen only once - while scrolling down
      easing: "ease-out-cubic",
    });
  }, []);

  return (
    <div className='overflow-hidden text-white ' id='home'>
      <Hero />
      <Services/>
      <Resume />
      <Project />
      <Skill />
      <Contact />
    </div>
  )
}

export default Home