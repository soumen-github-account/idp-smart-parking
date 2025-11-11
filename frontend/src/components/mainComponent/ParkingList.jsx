
import React from 'react'
import { parkingAreas } from '../../assets/data'

const ParkingList = () => {
  return (
    <div className='mt-3'>
        <div className='flex items-center justify-between'>
            <h1 className='text-t1 text-[16px] font-medium'>Parking near you</h1>
            <span className='text-blue-800 cursor-pointer'>See all</span>
        </div>

        <div className='flex flex-col gap-2 mt-3'>
            {
                parkingAreas.map((p, index)=>{
                    const availableCars = p.slots.car.filter((s) => !s.isBooked).length;
                    const availableBikes = p.slots.bike.filter((s) => !s.isBooked).length;
                    const availableTrucks = p.slots.truck.filter((s) => !s.isBooked).length;
                    return (
                    <div className='flex gap-4 border-1 border-gray-200 rounded-sm shadow-sm shadow-gray-100' key={index}>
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
  )
}

export default ParkingList
