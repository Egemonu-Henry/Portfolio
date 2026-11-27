import React from 'react'
import { BsEnvelopeAt } from "react-icons/bs";
import { FaWhatsapp } from "react-icons/fa6";
import { IoLogoLinkedin } from "react-icons/io5";
import Link from 'next/link'

const Contact = () => {
  return (
    <div className='py-16' id='contact'>
        <div className='w-[90%] sm:w-[80%] lg:w-[70%] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-center '>
            {/* text content */}
            <div>
                <h1 className='text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-200'> Contact me to see if I can help</h1>
                <p className='text-gray-400 mt-6 text-base sm:text-lg'>
                    Reach out to me today and let&apos;s discuss how i can help you achieve
                </p>
                <div className='mt-7'>
                    <div className='flex items-center space-x-3 mb-4'>
                        <FaWhatsapp className='size-9 text-cyan-300'/>
                        <Link href='https://wa.link/6pgu78' target="_blank"> <p className='text-xl font-bold text-gray-400'>+234 8100033488</p></Link>
                       
                    </div>
                    <div className='flex items-center space-x-3 mb-4'>
                        <BsEnvelopeAt className='size-9 text-cyan-300'/>
                        <Link href='mailto:egemonuhenry1@gmail.com' target="_blank"><p className='text-xl font-bold text-gray-400'>egemonuhenry1@gmail.com</p> </Link>
                    </div>
                    <div className='flex items-center space-x-3 mb-4'>
                        <IoLogoLinkedin className='size-9 text-cyan-300'/>
                        <Link href='https://www.linkedin.com/in/egemonu-henry-049359352/' target="_blank"><p className='text-xl font-bold text-gray-400'>Egemonu Henry</p></Link>
                        
                    </div>
                </div>
            </div>
            {/* Contact form */}
            <div className ='p-5 md:p-10 bg-[#131332] rounded-lg justify-center flex items-center flex-col' >
                <input type="text" placeholder='Name' className='px-4 py-3.5 bg-[#363659] text-white outline-none rounded-md w-full placeholder:text-white/70' />
               
                <input type="email" placeholder='Email Address' className='px-4 py-3.5 mt-6 bg-[#363659] text-white outline-none rounded-md w-full placeholder:text-white/70' />
               
                <input type="text" placeholder='Mobile Number' className='px-4 py-3.5 mt-6 bg-[#363659] text-white outline-none rounded-md w-full placeholder:text-white/70' />
                
                <textarea placeholder='Your Message' className='px-4 py-3.5 mt-6 bg-[#363659] text-white outline-none rounded-md w-full placeholder:text-white/70 h-40'  >

                </textarea>

                <button className='mt-8 px-12 py-4 bg-blue-950 hover:bg-blue-900 transition-all duration-300 text-white rounded-full cursor-pointer'>Send Message</button>

            </div>
        </div>
    </div>
  )
}

export default Contact