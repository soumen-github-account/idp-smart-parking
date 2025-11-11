import React from 'react'
import { LiaCarSideSolid } from "react-icons/lia";
import { RiMotorbikeLine } from "react-icons/ri";
import { BsTruck } from "react-icons/bs";
import { FaBicycle, FaCar, FaTruck } from 'react-icons/fa';

const data = [
    {
        name: "Car",
        icon: LiaCarSideSolid,
    },
    {
        name: "Bike",
        icon: RiMotorbikeLine,
    },
    {
        name: "Truck",
        icon: BsTruck,
    },
]

const Category = () => {

  return (
    // <div className='w-full flex justify-between items-center mt-2 gap-4'>
    //   {data.map((d, index) => {
    //     const Icon = d.icon; // assign to a variable to render dynamically
    //     return (
    //       <div
    //         key={index}
    //         className="flex flex-col items-center px-6 py-1 w-full rounded-md bg-gray-50 border-1 border-gray-300 hover:shadow-lg inset-shadow-sm transition cursor-pointer gap-1"
    //       >
    //         <Icon className="text-3xl text-green-600" />
    //         <span className="text-sm text-t2">{d.name}</span>
    //       </div>
    //     );
    //   })}
    // </div>
    <div className="mt-2">
                <div className="flex justify-between gap-3">
                  {[
                    { type: "car", icon: <FaCar /> },
                    { type: "truck", icon: <FaTruck /> },
                    { type: "bike", icon: <FaBicycle /> },
                  ].map((v) => (
                    <button
                      key={v.type}
                      className={`flex flex-col items-center w-full py-2 rounded-xl border-1 border-slate-300 bg-slate-50 text-slate-700`}
                    >
                      <span className="text-xl">{v.icon}</span>
                      <span className="text-xs mt-1 capitalize">{v.type}</span>
                    </button>
                  ))}
                </div>
              </div>
  )
}

export default Category
