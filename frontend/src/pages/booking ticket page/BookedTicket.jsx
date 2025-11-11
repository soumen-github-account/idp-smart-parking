import React, { useEffect, useState } from "react";
import NavSystem from "../../components/navbar/NavSystem";
import { bookings } from "../../assets/data";

const BookedTicket = () => {
  const [bookingFilter, setBookingFilter] = useState([]);
  const [status, setStatus] = useState("Ongoing");

  useEffect(() => {
    if (Array.isArray(bookings)) {
      const filtered = bookings.filter((booked) => booked.status === status);
      setBookingFilter(filtered);
    }
  }, [status]);

  return (
    <div>
      <NavSystem title={"Booked Ticket"} />

      <div className="sm:pt-23 pt-12 flex items-center justify-center">
        <div className="min-w-[80vw] h-screen">
          <div className="flex items-center justify-center">
            <div className="min-w-[40vw] mx-auto p-4 font-sans">
              {/* Tabs */}
              <div className="flex justify-between mb-4 gap-1 border border-gray-200 bg-gray-200 rounded-md shadow-md p-1">
                {["Ongoing", "Completed", "Cancelled"].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setStatus(tab)}
                    className={`px-4 py-2 w-full rounded-md text-sm font-medium transition-all duration-200 ${
                      tab === status
                        ? "bg-primary shadow-sm text-white"
                        : "bg-white text-gray-600"
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              {/* Booking Cards */}
              {bookingFilter.length > 0 ? (
                bookingFilter.map((booking, index) => (
                  <div
                    key={index}
                    className="flex items-center bg-white shadow-md rounded-lg p-4 mb-4"
                  >
                    <img
                      src={booking.image}
                      alt={booking.name}
                      className="w-20 h-20 rounded-lg object-cover mr-4"
                    />
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold">{booking.name}</h3>
                      <p className="text-sm text-gray-500">{booking.location}</p>
                      <p className="text-sm text-gray-700">{booking.price}</p>
                      <p className="text-sm text-yellow-500">⭐ {booking.rating}</p>
                      <div className="flex gap-2 mt-2">
                        {status === "Ongoing" && (
                          <button className="bg-red-50 border-1 border-red-400 text-red-500 shadow-md px-3 py-1 rounded">
                            Cancel
                          </button>
                        )}
                        <button className="bg-primary shadow-md text-white px-7 py-1 rounded">
                          View
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-center text-gray-500 mt-10">
                  No {status.toLowerCase()} bookings found.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookedTicket;
