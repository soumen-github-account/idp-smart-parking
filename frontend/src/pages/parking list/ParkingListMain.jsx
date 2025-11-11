import React, { useEffect, useState } from 'react'
import NavSystem from '../../components/navbar/NavSystem'
import { IoSearchOutline } from "react-icons/io5";
import { parkingAreas } from '../../assets/data';
import { useNavigate } from 'react-router-dom';

const ParkingListMain = () => {
    const [title, setTitle] = useState('All Parking')
    const navigate = useNavigate();
  return (
    <div>
        <NavSystem title={title} />
        <div className='sm:pt-23 pt-14 md:px-30 px-3'>
            <div className='bg-gray-200 rounded-full flex items-center justify-center p-1 border-2 border-gray-200 hover:border-primary hover:bg-white transition-all duration-75 ease-in'>
                <input type="text" placeholder='Search here...' className='w-full h-10 outline-none px-3 text-t2' />
                <div className='rounded-full bg-primary hover:bg-green-600/100 text-white p-2 text-[20px] cursor-pointer'>
                    <IoSearchOutline />
                </div>
            </div>

            <div className='flex flex-col gap-2 mt-4'>
                {
                    parkingAreas.map((p, index)=>{
                        const availableCars = p.slots.car.filter((s) => !s.isBooked).length;
                        const availableBikes = p.slots.bike.filter((s) => !s.isBooked).length;
                        const availableTrucks = p.slots.truck.filter((s) => !s.isBooked).length;
                        return (
                        <div onClick={()=>navigate(`/all-parking/parking-show/${p.id}`)} className='flex gap-4 border-1 border-gray-200 rounded-sm shadow-sm shadow-gray-100 cursor-pointer' key={index}>
                            <div><img src={p.image} className='w-24 rounded-sm h-full' alt="" /></div>
                            <div className='py-1'>
                                <p className='font-medium text-t1 text-[15px]'>{p.name}</p>
                                <p className='text-[14px] text-t2'>{p.location}</p>
                                <div className='flex items-center'>
                                    <p className='text-[14px] text-t2'>{availableCars}/{p.slots.car.length} Cars</p>
                                    <p></p>
                                </div>
                            </div>
                        </div>
                        )
                    })
                }
            </div>
      </div>
    </div>
  )
}

export default ParkingListMain
