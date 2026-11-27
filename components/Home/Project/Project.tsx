import React from 'react'
import Image from 'next/image'

const Project = () => {
  return (
    <div className='py-16' id='work'>
        <h1 className='text-center text-2xl md:text-4xl xl:text-5xl font-bold text-white' > 
            A Small Selection of Recent <br /> <span className='text-cyan-300'>Projects</span>
        </h1>
        <div  className='w-[70%] mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 mt-16 '>
            <div>
                <Image src="/image/project1TC.png" 
                alt='project 1' 
                width={800} 
                height={650} 
                className='rounded-xl ' 
                data-aos='flip-down'
                />
                <h1 className='mt-4 text-xl sm:text-2xl font-semibold text-white'>Modern Tip Calculator</h1>
                <p>An intuitive financial utility application designed to quickly calculate tip amounts and split bills across multiple people.</p>
                <h1 className='pt-2 font-medium text-white'>Apps, UI</h1>
            </div>
            <div>
                <Image src="/image/project2LC.png" 
                alt='project 1' 
                width={800} 
                height={650} 
                className='rounded-xl '
                data-aos="zoom-in" 
                />
                <h1 className='mt-4 text-xl sm:text-2xl font-semibold text-white'>Letter Counter</h1>
                <p>A lightweight text utility tool that provides instant, real-time character and word count metric as users type.</p>
                <h1 className='pt-2 font-medium text-white'>Apps, UI</h1>
            </div>
            <div>
                <Image src="/image/project3MT.png" 
                alt='project 1' 
                width={800} 
                height={650} 
                className='rounded-xl ' 
                data-aos="flip-up"
                />
                <h1 className='mt-4 text-xl sm:text-2xl font-semibold text-white'>Modern Movie Tracker App</h1>
                <p>A feature-rich entertainment movie tracking web application that provides personalized dashboards dashboard and trending media feeds for users.</p>
                <h1 className='pt-2 font-medium text-white'>Apps, UI</h1>
            </div>
            <div>
                <Image src="/image/projext-ecom.png" 
                alt='e-commerce project' 
                width={800} 
                height={650} 
                className='rounded-xl ' 
                data-aos="flip-up"
                />
                <h1 className='mt-4 text-xl sm:text-2xl font-semibold text-white'>E-Commerce webpage</h1>
                <p>a modern, responsive e-commerce platform designed to provide a seamless online shopping experience, featuring an intuitive interface, elegant product displays, and easy navigation. Built with Next.js, React, TypeScript, and Tailwind CSS.</p>
                <h1 className='pt-2 font-medium text-white'>Apps, UI</h1>
            </div>
        </div>
    </div>
  )
}

export default Project