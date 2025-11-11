import React, { useEffect, useState } from 'react'
import { bookings } from '../../assets/data';
import NavSystem from '../../components/navbar/NavSystem';

const History = () => {
    
  return (
    <div>
      <NavSystem title={"History"} />

      <div className="sm:pt-23 pt-12 flex items-center justify-center">
        <div className="min-w-[80vw] h-screen">
          <div className="flex items-center justify-center">
            <div className="w-ful py-4 font-sans">
              {/* Booking Cards */}
              { bookings ?
                bookings.map((booking, index) => (
                  <div
                    key={index}
                    className="flex items-center bg-white shadow-md rounded-lg p-4 mb-4 max-sm:min-w-[89vw] sm:w-[83vw]"
                  >
                    <img
                      src={booking.image}
                      alt={booking.name}
                      className="w-20 h-20 rounded-lg object-cover mr-4"
                    />
                    <div className="md:flex items-center justify-between w-full">
                        <h3 className="text-lg font-semibold">{booking.name}</h3>
                        <p className="text-sm text-gray-500">{booking.location}</p>
                        <p className="text-sm text-gray-700">{booking.price}</p>
                        <div className='flex items-center justify-between gap-5'>
                            <p className="text-sm text-yellow-500">⭐ {booking.rating}</p>
                            <button className="bg-primary shadow-md text-white px-7 py-1 rounded">View</button>
                        </div>
                      {/* <div className="flex gap-2 mt-2">
                        <button className="bg-primary shadow-md text-white px-7 py-1 rounded">
                          View
                        </button>
                      </div> */}
                    </div>
                  </div>
                ))
               : (
                <p className="text-center text-gray-500 mt-10">
                  No bookings found.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default History
