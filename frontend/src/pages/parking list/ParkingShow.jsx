import React, { useEffect, useState } from "react";
import NavSystem from "../../components/navbar/NavSystem";
import { useNavigate, useParams } from "react-router-dom";
import { parkingAreas } from "../../assets/data";

import {
  FaCar,
  FaTruck,
  FaMotorcycle,
  FaBicycle,
  FaStar,
} from "react-icons/fa";
import { MdLocationOn, MdLocalParking } from "react-icons/md";
import ReviewSection from "./ReviewSection";

const ParkingShow = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const [title] = useState("Parking Slot");
    const [vehicleType, setVehicleType] = useState("car");
    const [area, setArea] = useState(null);

    const [availableCars, setAvailableCars] = useState(0);
    const [availableBikes, setAvailableBikes] = useState(0);
    const [availableTrucks, setAvailableTrucks] = useState(0);

    useEffect(() => {
        if (Array.isArray(parkingAreas)) {
        const numericId = Number(id);
        const filtered = parkingAreas.find((area) => area.id === numericId);

        if (filtered) {
            setArea(filtered);
            setAvailableCars(filtered.slots.car.filter((s) => !s.isBooked).length);
            setAvailableBikes(filtered.slots.bike.filter((s) => !s.isBooked).length);
            setAvailableTrucks(
            filtered.slots.truck.filter((s) => !s.isBooked).length
            );
        } else {
            setArea(null);
        }
        }
    }, [id]);

    if (!area) {
        return (
        <div className="h-screen flex items-center justify-center text-gray-500">
            Loading parking details...
        </div>
        );
    }

    const availableSlots =
        vehicleType === "car"
        ? availableCars
        : vehicleType === "bike"
        ? availableBikes
        : availableTrucks;

  return (
    <div>
      <NavSystem title={title} />

      <div className="pt-16 pb-28 md:px-30 flex flex-col items-center">
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden p-4 sm:min-w-[50vw] w-full sm:w-auto">
          {/* Image */}
          <img
            src={area.image}
            alt={area.name}
            className="w-full h-40 object-cover rounded-xl"
          />

          {/* Title + Rating */}
          <div className="flex justify-between items-center mt-3">
            <div>
              <h2 className="text-lg font-semibold text-gray-800">
                {area.name}
              </h2>
              <p className="text-sm text-gray-500">{area.location}</p>
            </div>
            <div className="flex items-center gap-1 text-yellow-500">
              <FaStar /> <span className="font-medium">4.7</span>
            </div>
          </div>

          {/* Details row */}
          <div className="flex flex-wrap items-center gap-2 mt-3 text-sm">
            <span className="bg-red-100 text-red-500 px-2 py-1 rounded-full">
              {availableSlots} slots left
            </span>
            <span className="bg-green-100 text-green-600 px-2 py-1 rounded-full flex items-center gap-1">
              <MdLocationOn /> 1.2 km
            </span>
            <span className="bg-yellow-100 text-yellow-600 px-2 py-1 rounded-full flex items-center gap-1">
              <MdLocalParking /> 500 cars
            </span>
          </div>

          {/* Vehicle selection */}
          <div className="mt-4">
            <h3 className="font-medium text-gray-700 mb-2">Select Vehicle</h3>
            <div className="flex justify-between gap-3">
              {[
                { type: "car", icon: <FaCar /> },
                { type: "truck", icon: <FaTruck /> },
                { type: "bike", icon: <FaBicycle /> },
              ].map((v) => (
                <button
                  key={v.type}
                  onClick={() => setVehicleType(v.type)}
                  className={`flex flex-col items-center w-full py-2 rounded-xl border transition-all ${
                    vehicleType === v.type
                      ? "border-green-500 bg-green-50 text-green-600"
                      : "border-gray-300 text-gray-500"
                  }`}
                >
                  <span className="text-xl">{v.icon}</span>
                  <span className="text-xs mt-1 capitalize">{v.type}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Date & Time */}
          <div className="mt-4">
            <h3 className="font-medium text-gray-700 mb-2">Date and Time</h3>
            <div className="flex items-center gap-2">
              <input
                type="date"
                className="border rounded-lg px-3 py-2 w-1/2 text-gray-700 focus:outline-green-500"
              />
              <input
                type="time"
                className="border rounded-lg px-3 py-2 w-1/2 text-gray-700 focus:outline-green-500"
              />
            </div>
          </div>

          {/* Reviews */}
          <div className="mt-5">
            <ReviewSection />
          </div>
        </div>
      </div>

      {/* Bottom fixed price bar */}
      <div className="fixed bottom-14.5 left-0 w-full bg-white shadow-md p-3 flex justify-between items-center">
        <div>
          <p className="text-sm text-gray-500">Total Price</p>
          <p className="text-lg font-semibold text-gray-800">$15.00/hour</p>
        </div>
        <button 
            onClick={() =>
                navigate(`/all-parking/select-spot/${area.id}`, {
                    state: { vehicleType }, // <-- pass vehicle type to next page
                })
            }
        className="bg-green-600 text-white px-5 py-2 rounded-xl hover:bg-green-700 transition">
          Select Spot
        </button>
      </div>
    </div>
  );
};

export default ParkingShow;
