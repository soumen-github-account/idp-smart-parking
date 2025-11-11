import React, { useEffect, useState } from 'react'
import logo from '../../assets/logo2.png'
import { SlBell } from "react-icons/sl";
const NavDesktop = () => {
    const [width, setWidth] = useState(window.innerWidth)
                
    useEffect(() => {
        const handleResize = () => setWidth(window.innerWidth)
        window.addEventListener("resize", handleResize)
        return () => window.removeEventListener("resize", handleResize)
    }, [])

    const navLinks = [
        { name: 'Home', path: '/main' },
        { name: 'All parking', path: '/all-parking' },
        { name: 'Booking History', path: '/history' },
    ];
  return (
    <>
    {width > 640 ?
    <div className='flex fixed md:w-[84vw] w-[88vw] items-center justify-between mt-3 border-b-1 border-b-gray-300 shadow-sm px-10 py-2 rounded-2xl bg-white z-30'>
      <div>
        <h1 className='text-2xl font-medium bg-clip-text text-transparent bg-gradient-to-bl to-green-700 from-green-200'>Spotto</h1>
      </div>

      <div className="hidden md:flex items-center gap-4 lg:gap-8">
        {navLinks.map((link, i) => (
            <a key={i} href={link.path} className={`group flex flex-col gap-0.5 text-slate-700 hover:text-green-500 text-[15px]`}>
              {link.name}
              <div className={`bg-green-500 h-0.5 w-0 group-hover:w-full transition-all duration-300`} />
            </a>
        ))}
      </div>

      <div className='flex items-center justify-center gap-4'>
        <p>Hi, Soumen</p>
        <img src={logo} className='rounded-full w-12 cursor-pointer' alt="" />
      </div>
    </div>
    :

    <div className='flex fixed w-full border-b-1 border-b-gray-300 py-2 px-3 shadow-sm left-0 items-center justify-between bg-white'>
        <div className='flex items-center gap-4'>
        <img src={logo} className='w-10 rounded-full' alt="" />
        <p>Hi, Soumen</p>
        </div>
        <div className='rounded-full border-1 border-gray-300 p-2'>
            <SlBell />
        </div>
    </div>

    }
    </>
  )
}

export default NavDesktop
