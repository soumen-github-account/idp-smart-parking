// // import React, { useEffect, useState } from 'react'
// // import car_img from '../../assets/car.png'
// // import NavDesktop from '../../components/navbar/NavDesktop';
// // import { GoArrowLeft } from 'react-icons/go';
// // import { useNavigate } from 'react-router-dom';

// // const SelectSpot = () => {
// //     const navigate = useNavigate()

// //     const slots = [
// //     { id: "A-11", status: "occupied" },
// //     { id: "A-12", status: "occupied" },
// //     { id: "A-13", status: "available" },
// //     { id: "A-14", status: "occupied" },

// //     { id: "B-11", status: "occupied" },
// //     { id: "B-12", status: "occupied" },
// //     { id: "B-13", status: "available" },
// //     { id: "B-14", status: "occupied" },

// //     { id: "C-11", status: "occupied" },
// //     { id: "C-12", status: "available" },
// //     { id: "C-13", status: "occupied" },
// //     { id: "C-14", status: "occupied" },
// //     ];

// //     const [width, setWidth] = useState(window.innerWidth)
                
// //     useEffect(() => {
// //         const handleResize = () => setWidth(window.innerWidth)
// //         window.addEventListener("resize", handleResize)
// //         return () => window.removeEventListener("resize", handleResize)
// //     }, [])


// //   return (
// //     <div>
// //         <div className='md:px-30 px-2'>
// //             {width > 640 && <NavDesktop />}
// //             <nav className='fixed flex items-center gap-3 shadow-sm w-[100vw] left-0 py-3 px-2 sm:hidden top-0 z-30 bg-white text-slate-800'>
// //                 <GoArrowLeft onClick={()=>navigate(-1)} className='text-[23px] cursor-pointer' />
// //                 <span className='text-[17px]'>Parking Slots</span>
// //             </nav>
// //         </div>

// //         <div className="min-h-screen bg-white flex flex-col items-center py-20 md:py-24 px-3">
// //         <div className="grid grid-cols-4 gap-6">
// //             {slots.map((slot) => (
// //             <div
// //                 key={slot.id}
// //                 className={`sm:w-24 w-15 sm:h-40 h-30 flex flex-col items-center justify-between border rounded-2xl shadow-sm p-2 ${
// //                 slot.status === "available"
// //                     ? "border-green-100 text-green-500 bg-green-50"
// //                     : "border-gray-300 text-gray-500 bg-gray-100"
// //                 }`}
// //             >
// //                 <span className="text-sm font-medium">{slot.id}</span>

// //                 {slot.status === "available" ? (
// //                 <span className="text-xs font-semibold text-green-600">
// //                     {/* Available */}
// //                 </span>
// //                 ) : (
// //                 <div className="h-20 my-1 bg-gray-200 rounded-md relative flex items-center justify-center">
// //                     {/* <div className="absolute top-0 left-0 w-full h-2 bg-red-400 rounded-t-md">
// //                     </div> */}
// //                         <img src={car_img} className='w-full md:h-20' alt="" />
// //                 </div>
// //                 )}
// //             </div>
// //             ))}
// //         </div>

// //         <div className="flex justify-between w-3/4 mt-12 text-gray-600">
// //             <p className="text-lg font-semibold">Entrance →</p>
// //             <p className="text-lg font-semibold">← Exit</p>
// //         </div>
// //         </div>
// //     </div>
// //   )
// // }

// // export default SelectSpot
// import React, { useEffect, useState } from "react";
// import car_img from "../../assets/car.png";
// import truck_img from "../../assets/truck.png";
// import bike_img from "../../assets/bike.png";

// import NavDesktop from "../../components/navbar/NavDesktop";
// import { GoArrowLeft } from "react-icons/go";
// import { useNavigate, useParams, useLocation } from "react-router-dom";
// import { parkingAreas } from "../../assets/data";
// import CancellationPolicy from "./CancellationPolicy";

// const SelectSpot = () => {
//   const navigate = useNavigate();
//   const { id } = useParams();
//   const location = useLocation();
//   const { vehicleType = "car" } = location.state || {}; // fallback default

//   const [width, setWidth] = useState(window.innerWidth);
//   const [area, setArea] = useState(null);
//   const [slots, setSlots] = useState([]);

//   const [slotId, setSlotId] = useState('')

//   useEffect(() => {
//     const areaData = parkingAreas.find((a) => a.id === Number(id));
//     if (areaData) {
//       setArea(areaData);
//       setSlots(areaData.slots[vehicleType] || []);
//     }
//   }, [id, vehicleType]);

//   useEffect(() => {
//     const handleResize = () => setWidth(window.innerWidth);
//     window.addEventListener("resize", handleResize);
//     return () => window.removeEventListener("resize", handleResize);
//   }, []);

//   if (!area) {
//     return (
//       <div className="h-screen flex items-center justify-center text-gray-500">
//         Loading slot data...
//       </div>
//     );
//   }

//   return (
//     <div className="pb-23">
//       <div className="md:px-30 px-2">
//         {width > 640 && <NavDesktop />}
//         <nav className="fixed flex items-center gap-3 shadow-sm w-[100vw] left-0 py-3 px-2 sm:hidden top-0 z-30 bg-white text-slate-800">
//           <GoArrowLeft onClick={() => navigate(-1)} className="text-[23px] cursor-pointer" />
//           <span className="text-[17px]">Parking Slots</span>
//         </nav>
//       </div>

//       <div className="bg-white flex flex-col z-0 items-center py-20 md:py-24 px-3">
//         <h1 className="text-2xl font-bold text-gray-700 mb-4">{area.name}</h1>
//         <p className="text-gray-500 mb-8 capitalize">
//           Vehicle Type: <span className="font-semibold">{vehicleType}</span>
//         </p>

//         <div className="grid grid-cols-4 gap-6">
//           {slots.map((slot) => (
//             <div
//               key={slot.slotNumber}
//               className={`sm:w-24 w-16 sm:h-40 h-30 flex flex-col items-center justify-between border rounded-2xl shadow-sm p-2 ${
//                 slot.isBooked
//                   ? "border-gray-300 text-gray-500 bg-gray-100"
//                   : "border-green-200 text-green-600 bg-green-50"
//               }`}
//             >
//               <span className="text-sm font-medium">{slot.slotNumber}</span>
//               {slot.isBooked ? (
//                 <div className="h-20 w-12 my-1 bg-gray-200 rounded-md relative flex items-center justify-center">
//                   {vehicleType === "car" && <img src={car_img} className="w-full md:h-20" alt="Car" />}
//                   {vehicleType === "bike" && <img src={bike_img} className="w-full md:h-20" alt="Car" />}
//                   {vehicleType === "truck" && <img src={truck_img} className="w-7 h-15" alt="Car" />}
                  
//                 </div>
//               ) : (
//                 <span className="text-xs font-semibold text-green-600">
//                   {/* Available */}
//                 </span>
//               )}
//             </div>
//           ))}
//         </div>

//         <div className="flex justify-between w-3/4 mt-12 text-gray-600">
//           <p className="text-lg font-semibold">Entrance →</p>
//           <p className="text-lg font-semibold">← Exit</p>
//         </div>
//       </div>

//       <CancellationPolicy />

//       <div className="fixed bottom-0 left-0 w-full px-3 bg-white rounded-t-2xl py-2 border-1 border-gray-200">
//           <div className="flex items-center justify-between my-2">
//             <p>1 selected</p>
//             <p>₹ 131</p>
//           </div>
//           <button className="bg-primary text-white rounded-full py-2 flex items-center justify-center w-full">Procced</button>
//       </div>

//     </div>
//   );
// };

// export default SelectSpot;


import React, { useEffect, useState } from "react";
import car_img from "../../assets/car.png";
import truck_img from "../../assets/truck.png";
import bike_img from "../../assets/bike.png";
import NavDesktop from "../../components/navbar/NavDesktop";
import { GoArrowLeft } from "react-icons/go";
import { useNavigate, useParams, useLocation } from "react-router-dom";
import { parkingAreas } from "../../assets/data";
import CancellationPolicy from "./CancellationPolicy";

const SelectSpot = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const location = useLocation();
  const { vehicleType = "car" } = location.state || {}; // fallback default

  const [width, setWidth] = useState(window.innerWidth);
  const [area, setArea] = useState(null);
  const [slots, setSlots] = useState([]);
  const [selectedSlots, setSelectedSlots] = useState([]); // ✅ Multiple selected slots

  // Load parking area data
  useEffect(() => {
    const areaData = parkingAreas.find((a) => a.id === Number(id));
    if (areaData) {
      setArea(areaData);
      setSlots(areaData.slots[vehicleType] || []);
    }
  }, [id, vehicleType]);

  // Window resize for navbar
  useEffect(() => {
    const handleResize = () => setWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  if (!area) {
    return (
      <div className="h-screen flex items-center justify-center text-gray-500">
        Loading slot data...
      </div>
    );
  }

  // ✅ Handle multiple slot selection
  const handleSlotClick = (slot) => {
    if (slot.isBooked) return; // ignore occupied

    if (selectedSlots.includes(slot.slotNumber)) {
      // If already selected → unselect it
      setSelectedSlots(selectedSlots.filter((s) => s !== slot.slotNumber));
    } else {
      // Add new slot to selection
      setSelectedSlots([...selectedSlots, slot.slotNumber]);
    }
  };

  const totalPrice = selectedSlots.length * 131; // Example per-slot cost ₹131

  return (
    <div className="pb-24">
      {/* Navbar */}
      <div className="md:px-30 px-2">
        {width > 640 && <NavDesktop />}
        <nav className="fixed flex items-center gap-3 shadow-sm w-[100vw] left-0 py-3 px-2 sm:hidden top-0 z-30 bg-white text-slate-800">
          <GoArrowLeft
            onClick={() => navigate(-1)}
            className="text-[23px] cursor-pointer"
          />
          <span className="text-[17px]">Parking Slots</span>
        </nav>
      </div>

      {/* Main content */}
      <div className="bg-white flex flex-col z-0 items-center py-20 md:py-24 px-3">
        <h1 className="text-2xl font-bold text-gray-700 mb-4">{area.name}</h1>
        <p className="text-gray-500 mb-8 capitalize">
          Vehicle Type: <span className="font-semibold">{vehicleType}</span>
        </p>

        {/* Slots Grid */}
        <div className="grid grid-cols-4 gap-6">
          {slots.map((slot) => (
            <div
              key={slot.slotNumber}
              onClick={() => handleSlotClick(slot)}
              className={`sm:w-24 w-16 sm:h-40 h-30 flex flex-col items-center justify-between border rounded-2xl shadow-sm p-2 cursor-pointer transition-all duration-200 
                ${
                  slot.isBooked
                    ? "border-gray-300 text-gray-500 bg-gray-100 cursor-not-allowed"
                    : selectedSlots.includes(slot.slotNumber)
                    ? "border-green-400 text-white bg-primary"
                    : "border-green-200 text-green-600 bg-green-50"
                }`}
            >
              <span className="text-sm font-medium">{slot.slotNumber}</span>
              {slot.isBooked ? (
                <div className="h-20 w-12 my-1 bg-gray-200 rounded-md relative flex items-center justify-center">
                  {vehicleType === "car" && (
                    <img src={car_img} className="w-full md:h-20" alt="Car" />
                  )}
                  {vehicleType === "bike" && (
                    <img src={bike_img} className="w-full md:h-20" alt="Bike" />
                  )}
                  {vehicleType === "truck" && (
                    <img src={truck_img} className="w-7 h-15" alt="Truck" />
                  )}
                </div>
              ) : (
                <span className="text-xs font-semibold">
                  {selectedSlots.includes(slot.slotNumber)
                    ? "Selected"
                    : "Available"}
                </span>
              )}
            </div>
          ))}
        </div>

        {/* Entrance & Exit */}
        <div className="flex justify-between w-3/4 mt-12 text-gray-600">
          <p className="text-lg font-semibold">Entrance →</p>
          <p className="text-lg font-semibold">← Exit</p>
        </div>
      </div>

      <CancellationPolicy />

      {/* Proceed Section */}
      {selectedSlots.length > 0 && (
        <div className="fixed bottom-0 left-0 w-full px-4 bg-white rounded-t-2xl py-3 border-t border-gray-200 shadow-lg">
          <div className="flex items-center justify-between mb-2 text-gray-700">
            <p className="text-sm">
              {selectedSlots.length} slot{selectedSlots.length > 1 ? "s" : ""} selected
            </p>
            <p className="font-semibold">₹ {totalPrice}</p>
          </div>
          <button
            onClick={() =>
              navigate("/payment", {
                state: { selectedSlots, vehicleType, area, totalPrice },
              })
            }
            className="bg-primary hover:bg-green-600 text-white rounded-full py-2 text-center w-full font-semibold"
          >
            Proceed
          </button>
        </div>
      )}
    </div>
  );
};

export default SelectSpot;
