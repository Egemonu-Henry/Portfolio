import React from 'react'
import Image from 'next/image'

type props = {
    icon: string;
    name: string;
    description: string;
}

const ServiceCard = ({description, icon, name}:props) => {
  return (
    <div>
        <Image src={icon} height={60}alt='image' width={60} />
        <h1 className='text-xl md:text-2xl font-bold text-gray-200 mt-6'> {name} </h1>
        <p className='mt-6 text-gray-300'> {description} </p>
    </div>
  )
}

export default ServiceCard