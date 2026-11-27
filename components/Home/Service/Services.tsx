import React from 'react'
import ServiceCard from './ServiceCard'

const Services = () => {
  return (
    <div className='py-16 'id='service'>
        <h1 className='text-center text-2xl md:text-4xl xl:text-5xl fontbolq text-white'>
            Collaborate with Brands <br/> and Agencies to create <br/> Impactful results
        </h1>
        <div data-aos='flip-right' className='w-[90%] sm:w-[70%]  mx-auto grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-10 mt-20 items-center justify-center '>
            <div>
                <ServiceCard icon="/image/s1.png" name="UI and UX" description="designing interfaces that are intuisive, efficient and enjoyable to use" />
                
            </div>
            <div>
                <ServiceCard icon="/image/s2.png" name="Web and Mobile App" description="designing interfaces that are intuisive, efficient and enjoyable to use" />
                
            </div>
            <div>
                <ServiceCard icon="/image/s3.png" name="Design and Creativity" description="designing interfaces that are intuisive, efficient and enjoyable to use" />
                
            </div>
            <div>
                <ServiceCard icon="/image/s4.png" name="Development" description="designing interfaces that are intuisive, efficient and enjoyable to use" />
                
            </div>
        </div>
    </div>
  )
}

export default Services