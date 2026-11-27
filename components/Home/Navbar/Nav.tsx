"use client"
import { NavLinks } from '@/constants/contants'
import Link from 'next/link';
import Image from 'next/image';
import React, { useEffect, useState } from 'react'
import { BiDownload } from 'react-icons/bi';
import {FaCode} from 'react-icons/fa'
import { HiBars3BottomRight } from 'react-icons/hi2';

type props= {
    openNav:()=>void;
}


const Nav = ({openNav}:props) => {

    const [navbg, setNavbg] = useState(true);
    useEffect(()=>{
        const handler =()=>{
            if (window.scrollY >=90) {
                setNavbg(true)
            }
            if (window.scrollY <90) {
                setNavbg(false)
            }
        };
        window.addEventListener("scroll", handler);
        return () => {
            window.removeEventListener('scroll', handler)
        }
    }, [])

  return (
    <div className={`transition-all ${navbg ? 'bg-[#0f142ed9] shadow-md' :  'fixed'} duration-200 h-[12vh] z-10000 fixed w-full` }>
        <div className='flex items-center h-full justify-between w-full p-4  '>

            {/* logo */}
            <div className='flex items-center space-x-1 '>
                {/* <div className='size-10 bg-white rounded-full flex items-center justify-center flex-col'>
                    <FaCode className='size-10 text-black'/>
                </div>
                <h1 className='text-xl hidden sm:block md:text-xl text-white font-bold'>
                    Mazi
                </h1> */}
                <Image 
                    src="/image/logo.png"
                    alt='logo'
                    height={80}
                    width={80}
                />
            </div>
            {/* NavLinks */}
            <div className='hidden lg:flex items-center space-x-10 gap-4 pr-3'>
                {NavLinks.map((content) => {
                    return (
                        <Link key={content.id} href={content.url}  className='text-base hover:text-cyan-300 text-white font-medium transition-all duration-200'>
                            <p> {content.label} </p> 
                        </Link>
                    );
                })}
            </div>
            {/* buttons */} 
            {/* <div className='flex items-center space-x-4'>
                {/* CV Button */}
                {/* <button className='px-8 py-3.5 text-sm cursor-pointer rounded-2xl bg-blue-800 hover:bg-blue-900 transition-all duration-300 text-white flex items-center space-x-2'>
                    <BiDownload className='size-5'/>
                    <span>Download CV</span>
                </button> */}
                {/* Burger
            </div> */}
                <HiBars3BottomRight onClick={openNav} className='size-8 cursor-pointer text-white lg:hidden' />
                
        </div>
    </div>
)
}

export default Nav