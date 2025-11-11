import React from 'react'
import { GoHomeFill } from "react-icons/go";
import { MdPallet } from "react-icons/md";
import { FaHistory } from "react-icons/fa";
import { NavLink } from 'react-router-dom';
import { MdAccountBox } from "react-icons/md";
import { RiParkingFill } from "react-icons/ri";
import { MdAccountCircle } from "react-icons/md";
import { IoTicket } from "react-icons/io5";

const navItems = [
  { to: '/main', icon: GoHomeFill, label: 'Home' },
  { to: '/all-parking', icon: RiParkingFill, label: 'All Parking' },
  { to: '/booked-ticket', icon: IoTicket, label: 'Booked' },
  { to: '/history', icon: FaHistory, label: 'History' },
  { to: '/profile', icon: MdAccountCircle, label: 'Profile' },
]

const NavMobile = () => {
  return (
    <div className='fixed bottom-0 w-full bg-gray-200 left-0 rounded-t-3xl flex items-center justify-between px-5 py-2 sm:hidden z-30'>
      {navItems.map(({ to, icon: Icon, label }) => (
        <div className='flex flex-col items-center justify-center text-[7px] text-slate-800'>
          <NavLink
            to={to}
            aria-label={label}
            className={({ isActive }) =>
              `rounded-full transition-all flex flex-col items-center justify-center ${
                isActive ? 'text-green-800' : 'opacity-50'
              }`
            }
          >
           <Icon size={22} />
           <span className='mt-1 text-[10px] font-semibold'>{label}</span>
          </NavLink>
        </div>
      ))}
    </div>
  )
}

export default NavMobile
