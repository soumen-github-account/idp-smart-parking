import React, { useEffect, useState } from 'react'
import { GoArrowLeft } from 'react-icons/go'
import { useNavigate } from 'react-router-dom'
import NavMobile from './NavMobile';
import NavDesktop from './NavDesktop';

const NavSystem = ({title}) => {
  const navigate = useNavigate();
  const [width, setWidth] = useState(window.innerWidth)
            
  useEffect(() => {
      const handleResize = () => setWidth(window.innerWidth)
      window.addEventListener("resize", handleResize)
      return () => window.removeEventListener("resize", handleResize)
  }, [])

  return (
    <div className='md:px-30 px-2'>
      <NavMobile />
        {width > 640 && <NavDesktop />}
        <nav className='fixed flex items-center gap-3 shadow-sm w-[100vw] left-0 py-3 px-2 sm:hidden top-0 z-30 bg-white text-slate-800'>
            <GoArrowLeft onClick={()=>navigate(-1)} className='text-[23px] cursor-pointer' />
            <span className='text-[17px]'>{title}</span>
        </nav>
    </div>
  )
}

export default NavSystem
