import { NavLinks } from '@/constants/contants'
import React from 'react'
import Link from 'next/link';
import {CgClose} from 'react-icons/cg'

type props = {
  showNav:boolean;
  closeNav: ()=> void;
}

const MobileNav = ({closeNav, showNav}:props) => {

  const navOpen = showNav ? "translate-x-0" : "translate-x-[100%] " 

  return (
    <div>
      {/* overlay */}
      <div className={`fixed inset-0 ${navOpen} transform transition-all right-0 duration-500 z-1000 bg-transparent opacity-70 w-full h-screen`  }>

      </div>
      {/* navlinks */}
      <div className= {`text-white ${navOpen} fixed justify-center flex flex-col h-full transform transition-all duration-500 delay-300 w-[70%] sm:w-[60%] bg-cyan-700 space-y-6 z-100050 right-0 `}>
        {NavLinks.map((link)=>{
          return (
            <Link key={link.id} href={link.url}>
              <p className='text-white w-fit text-xl ml-12 border-b-[1.5px] pb-1 border-white sm:text-[30px] '> {link.label} </p>
            </Link>
          )
        })}
        {/* cancel icon */}
        <CgClose onClick={closeNav} className='absolute top-6 right-[1.4rem] sm:size-8 size-8 ' />
      </div>
    </div>
  )
}

export default MobileNav
