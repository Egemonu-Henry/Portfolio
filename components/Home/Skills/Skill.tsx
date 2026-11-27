"use client"
import { Skills } from '@/constants/contants'
import React from 'react'
import Tilt from 'react-parallax-tilt';



const Skill = () => {

    

  return (
    <div className='text-white py-16'id='skill'>
        <h1 className='text-center text-2xl md:text-4xl xl:text-5xl fontbolq text-white'>
            My <span className='text-cyan-300'>Skills</span>
        </h1>
        <div className='flex flex-wrap justify-center gap-6 mt-16'>
            {Skills.map((skill)=>{
                return(
                    <Tilt key={skill.id} scale={1.5} transitionSpeed={400}>
                        <div className='bg-[#14134145] text-center w-40 h-46 rounded-3xl flex-col flex items-center justify-center shadow-lg transition hover:scale-105 '>
                            <div className='text-5xl mb-4 text-gray-300'>
                                <skill.icon/>
                            </div>
                            <p className='text-2xl font-semibold'> {skill.percentage} % </p>
                            <p className='text-purple-400 mt-1'> {skill.name} </p>
                        </div>
                    </Tilt>
                )
            })}
        </div>
    </div>
  )
}

export default Skill