
import React, { useEffect, useState } from "react";
import { Car, ParkingSquare, Gauge, CircleCheck } from "lucide-react";

const BLYNK_TOKEN = "aXusYL_F6bNxO-P16JggDeezjDL_jn8Y";

const Dashboard = () => {
  const [slots, setSlots] = useState([
    { id: "C1", booked: false, startTime: null },
    { id: "C2", booked: false, startTime: null },
    { id: "C3", booked: false, startTime: null },
    { id: "C4", booked: false, startTime: null },
  ]);

  // Load full history (array per slot)
  const [history, setHistory] = useState(() => {
    const stored = localStorage.getItem("slotHistory");
    return stored ? JSON.parse(stored) : {};
  });

  const totalSlots = slots.length;
  const bookedSlots = slots.filter((s) => s.booked).length;
  const availableSlots = totalSlots - bookedSlots;

  const fetchSlotData = async () => {
    try {
      const responses = await Promise.all([
        fetch(`https://blynk.cloud/external/api/get?token=${BLYNK_TOKEN}&V1`),
        fetch(`https://blynk.cloud/external/api/get?token=${BLYNK_TOKEN}&V2`),
        fetch(`https://blynk.cloud/external/api/get?token=${BLYNK_TOKEN}&V3`),
        fetch(`https://blynk.cloud/external/api/get?token=${BLYNK_TOKEN}&V4`),
      ]);

      const values = await Promise.all(responses.map((r) => r.text()));

      setSlots((prevSlots) =>
        prevSlots.map((slot, index) => {
          const bookedNow = values[index] === "1";
          const bookedBefore = slot.booked;
      
      
      // When slot just got booked
          if (!bookedBefore && bookedNow) {
            return { ...slot, booked: true, startTime: new Date().toISOString() };
          }

          // When slot just got free
          if (bookedBefore && !bookedNow) {
            const endTime = new Date().toISOString();

            setHistory((prevHistory) => {
              const updated = { ...prevHistory };
              if (!updated[slot.id]) updated[slot.id] = [];

              // Prevent duplicate entries
              const last = updated[slot.id][updated[slot.id].length - 1];
              if (
                !last ||
                last.startTime !== slot.startTime ||
                (last.startTime === slot.startTime && last.endTime === null)
              ) {
                updated[slot.id].push({
                  startTime: slot.startTime,
                  endTime,
                });
                localStorage.setItem("slotHistory", JSON.stringify(updated));
              }

              return updated;
            });

            return { ...slot, booked: false, startTime: null };
          }
          return slot;
        })
      );
    } catch (err) {
      console.error("Fetch failed:", err);
    }
  };

  useEffect(() => {
    fetchSlotData();
    const interval = setInterval(fetchSlotData, 3000);
    return () => clearInterval(interval);
  }, []);

  const formatTime = (iso) => {
    if (!iso) return "-";
    const date = new Date(iso);
    return date.toLocaleString();
  };

  const deleteRecord = (slotId, index) => {
    const updated = { ...history };
    updated[slotId].splice(index, 1);
    if (updated[slotId].length === 0) delete updated[slotId];
    setHistory(updated);
    localStorage.setItem("slotHistory", JSON.stringify(updated));
  };

  const clearAllHistory = () => {
    setHistory({});
    localStorage.removeItem("slotHistory");
  };

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-indigo-50 to-sky-100 text-gray-800">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r-1 border-r-gray-300 p-6 hidden md:flex flex-col justify-between">
        <div>
          <h1 className="text-2xl font-bold text-indigo-600 mb-10">ParkAdmin</h1>
          <nav className="space-y-4">
            <a href="#" className="flex items-center gap-3 text-indigo-600 font-medium">
              <Car className="w-5 h-5" /> Dashboard
            </a>
            <a href="#" className="flex items-center gap-3 text-gray-600 hover:text-indigo-500">
              <ParkingSquare className="w-5 h-5" /> Slots
            </a>
            <a href="#" className="flex items-center gap-3 text-gray-600 hover:text-indigo-500">
              <Gauge className="w-5 h-5" /> Reports
            </a>
          </nav>
        </div>
        <div className="text-sm text-gray-400 mt-10">© 2025 ParkAdmin</div>
      </aside>

      {/* Main */}
      <main className="flex-1 sm:p-8 px-4 py-8 max-h-screen overflow-scroll scroll-hide">
        {/* Top Section */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-3xl font-semibold">Parking Overview</h2>
            <p className="text-gray-500 text-sm mt-1">Live slot data from IoT sensors</p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
          <div className="bg-indigo-600 text-white rounded-2xl shadow-lg p-6">
            <h3>Total Slots</h3>
            <p className="text-4xl font-bold mt-2">{totalSlots}</p>
          </div>
          <div className="bg-emerald-500 text-white rounded-2xl shadow-lg p-6">
            <h3>Available</h3>
            <p className="text-4xl font-bold mt-2">{availableSlots}</p>
          </div>
          <div className="bg-rose-500 text-white rounded-2xl shadow-lg p-6">
            <h3>Booked</h3>
            <p className="text-4xl font-bold mt-2">{bookedSlots}</p>
          </div>
        </div>

        {/* Slot Overview */}
        <div className="bg-white rounded-2xl shadow p-6 mb-10">
          <h3 className="text-lg font-semibold mb-4 text-gray-700">Slot Overview</h3>
          <div className="grid grid-cols-4 gap-4">
            {slots.map((slot) => (
              <div
                key={slot.id}
                className={`p-6 text-center rounded-xl font-semibold shadow transition ${
                  slot.booked
                    ? "bg-gradient-to-r from-red-500 to-rose-500 text-white"
                    : "bg-gradient-to-r from-green-100 to-emerald-200 text-green-800"
                }`}
              >
                {slot.id}
              </div>
            ))}
          </div>
        </div>

        {/* Activity Table */}
        <div className="bg-white rounded-2xl shadow overflow-hidden">
          <div className="p-6 border-b-1 border-b-gray-300">
            <h3 className="text-lg font-semibold text-gray-700">Activity Log</h3>
          </div>
          <table className="w-full text-sm">
            <thead className="bg-indigo-50 text-indigo-700">
              <tr>
                <th className="text-left py-3 px-6">Slot</th>
                <th className="text-left py-3 px-6">Start Time</th>
                <th className="text-left py-3 px-6">Status</th>
              </tr>
            </thead>
            <tbody>
              {slots.map((slot) => (
                <tr key={slot.id} className="border-b-1 border-b-gray-300 hover:bg-gray-50">
                  <td className="py-3 px-6">{slot.id}</td>
                  <td className="py-3 px-6">{formatTime(slot.startTime)}</td>
                  <td className="py-3 px-6">
                    <span
                      className={`flex items-center gap-1 font-medium ${
                        slot.booked ? "text-rose-600" : "text-green-600"
                      }`}
                    >
                      <CircleCheck className="w-4 h-4" />
                      {slot.booked ? "Booked" : "Free"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Full History */}
        <div className="max-w-4xl mx-auto mt-10 bg-gray-100 p-6 rounded-2xl backdrop-blur-md shadow-lg">
          <h2 className="text-2xl font-semibold mb-4 text-center">Parking History</h2>

          {Object.keys(history).length === 0 ? (
            <p className="text-center text-gray-700">No history yet.</p>
          ) : (
            <ul className="space-y-3">
              {Object.entries(history).map(([slotId, records]) =>
                records.reverse().map((record, index) => (
                  <li
                    key={`${slotId}-${index}`}
                    className="flex justify-between items-center bg-white p-3 rounded-xl"
                  >
                    <div>
                      <span className="font-semibold">Slot {slotId}</span>
                      <p className="text-sm">
                        {formatTime(record.startTime)} → {formatTime(record.endTime)}
                      </p>
                    </div>
                    <button
                      onClick={() => deleteRecord(slotId, index)}
                      className="bg-red-400 hover:bg-red-600 text-white px-3 py-1 rounded-sm text-sm"
                    >
                       Delete
                    </button>
                  </li>
                ))
              )}
            </ul>
          )}

          {Object.keys(history).length > 0 && (
            <button
              onClick={clearAllHistory}
              className="mt-4 w-full bg-gray-700 hover:bg-gray-800 text-white py-2 rounded-lg"
            >
             Clear All History
            </button>
          )}
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
