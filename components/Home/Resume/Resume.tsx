import React from 'react'
import ResumeCard from './ResumeCard'
import { FaCodepen, FaReact } from 'react-icons/fa'
import { BiBadge, BiData } from 'react-icons/bi'

const Resume = () => {
  return (
    <div className='pt-20 pb-16 ' id='resume'>
        <div className='w-[70%] sm:w-[90%] mx-auto grid grid-cols-1 xl:grid-cols-2 gap-10 '>
            {/* Work section */}
            <div>
                <h1 className='text-3xl sm:text-4xl font-bold text-white'>My Work <span className='text-cyan-200'>Experience</span> </h1>
                <div className='mt-10 '>
                    <ResumeCard Icon={FaCodepen} role="Full-Stack Developer"
                     description='Building dynamic, scalable web applications using modern technologies. Experienced in developing frontend interfaces and backend services, integrating REST APIs, managing databases, and implementing authentication systems.'
                    />
                    <ResumeCard Icon={FaReact} role="Frontend Developer" 
                     description='Creating responsive, user-friendly web interfaces with React, Next.js, TypeScript, and Tailwind CSS. Focused on reusable components, clean code, performance, and delivering intuitive user experiences.' 
                    />
                    <ResumeCard Icon={BiData} role="Backend Developer" 
                     description='Building scalable server-side applications using Node.js, Express, and MongoDB. Focused on developing RESTful APIs, database management, secure authentication, efficient data handling, and ensuring reliable communication between frontend applications and backend services.'
                    />
                </div>
            </div>
            {/* edu part */}
            <div>
                <h1 className='text-3xl sm:text-4xl font-bold text-white'>
                    My <span className='text-cyan-200'>Education </span> 
                </h1>
                <div className='mt-10 '>
                    <ResumeCard Icon={BiBadge} role="Mechanical Engineering,
                     University of Jos" 
                     description='.'
                     date='Jan 2018 - july 2025'
                    />
                    <ResumeCard Icon={FaReact} 
                     role="Frontend Developer, 1411"
                     description='.'
                     date='April 2026 - Oct 2026'
                    />
                    <ResumeCard Icon={BiData} role="Backend Engineering, 1411"
                     description='.'
                     date='April 2026 - Oct 2026'
                    />
                </div>
            </div>
        </div>
    </div>
  )
}

export default Resume