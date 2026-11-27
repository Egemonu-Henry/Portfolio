"use client"
import Image from 'next/image'
import React from 'react'
import Typewriter from 'typewriter-effect';
import { FaArrowRightLong } from "react-icons/fa6";


const Hero = () => {
  return (
      <div className='relative h-screen flex items-center justify-center text-white overflow-hidden flex-col mt-4 ' >
        
        <div className='relative z-10 flex flex-col items-center'>
            <Image 
            src="/Image/me.webp" alt='hero-image' 
            width={250} 
            height={250} 
            className='rounded-full border-5 border-[#0c0c48aa] ' 
            data-aos="fade-up" 
            />
            <h1 data-aos="fade-up" data-aos-delay='200'  className='text-2xl sm:text-4xl md:text-4xl lg:text-5xl font-bold text-center mt-6 tracking-wide'>
                Create web products, <br/> <span className='text-cyan-300 '>brands and experiences.</span> 
            </h1>
            <h2 className='mt-5 text-sm px-2 text-center sm:text-2xl font-medium items-center flex'>
                Hi! I&apos;m Henry - A passionate
                <span className='font-bold text-cyan-300'>
                    <Typewriter options={{
                        strings:[
                            'Frontend-Developer...',
                            // 'Backend Developer...',
                            'Web Developer...'
                        ],
                        autoStart:true,
                        loop: true,
                        delay:80,
                        // deleteSpeed: 100,
                        wrapperClassName: 'pl-2 '
                    }}/>
                </span>
            </h2>
            <button className='mt-6 px-10 bg-blue-700 py-3 hover:bg-blue-900 transition-all duration-300 cursor-pointer rounded-full font-medium text-lg'>
                <span>See my Work</span>
                <FaArrowRightLong className="size-5 ml-2 inline-block" />
            </button>
        </div>
    </div>
  )
}

export default Hero