import React from "react";

const CancellationPolicy = () => {
  const refundData = [
    {
      time: "Up to 168h before departure",
      period: "Until 28 Sept, 10:30",
      refund: "90% of base fare",
    },
    {
      time: "72h before departure",
      period: "28 Sept, 10:30 - 02 Oct, 10:30",
      refund: "85% of base fare",
    },
    {
      time: "48h before departure",
      period: "02 Oct, 10:30 - 03 Oct, 10:30",
      refund: "80% of base fare",
    },
    {
      time: "24h before departure",
      period: "03 Oct, 10:30 - 04 Oct, 10:30",
      refund: "65% of base fare",
    },
    {
      time: "2h before departure",
      period: "04 Oct, 10:30 - 05 Oct, 08:30",
      refund: "50% of base fare",
    },
    {
      time: "Less than 2h before departure",
      period: "05 Oct, 08:30 - 05 Oct, 10:30",
      refund: "No refund",
      highlight: true,
    },
  ];

  return (
    <div className="max-w-md mx-auto bg-white border border-gray-200 rounded-lg shadow-sm p-4">

      {/* Title */}
      <h1 className="text-xl font-semibold mb-3">Cancellation policy</h1>

      {/* Important Notice */}
      <div className="bg-orange-50 border border-orange-200 rounded-md p-3 mb-4">
        <p className="text-orange-700 font-semibold flex items-center">
          ⚠️ Important refund details
        </p>
        <p className="text-sm text-gray-700 mt-1">
          Convenience Fee are non-refundable
        </p>
      </div>

      {/* Table Header */}
      <div className="grid grid-cols-2 bg-gray-50 border border-gray-200 rounded-t-md text-sm font-medium text-gray-700">
        <div className="p-3 border-r border-gray-200">Time window</div>
        <div className="p-3">Refund</div>
      </div>

      {/* Table Rows */}
      {refundData.map((item, index) => (
        <div
          key={index}
          className={`grid grid-cols-2 border-x border-b border-gray-200 text-sm ${
            item.highlight ? "bg-blue-50 font-medium" : ""
          }`}
        >
          <div className="p-3 border-r border-gray-200">
            <p>{item.time}</p>
            <p className="text-xs text-gray-500">{item.period}</p>
          </div>
          <div
            className={`p-3 ${
              item.highlight ? "text-red-600 font-semibold" : "text-gray-800"
            }`}
          >
            {item.refund}
          </div>
        </div>
      ))}
    </div>
  );
};

export default CancellationPolicy;
