// import { useEffect, useState } from "react";
// import {
//   ResponsiveContainer,
//   BarChart,
//   Bar,
//   XAxis,
//   YAxis,
//   Tooltip,
// } from "recharts";
// import { getSocket } from "../../utils/socket"; // use named export

// export const BandwidthChart = () => {
//   const [range, setRange] = useState("1H");
//   const [bandwidthData, setBandwidthData] = useState([]);

//   useEffect(() => {
//     const socket = getSocket();
//     if (!socket) return; // Prevent running if socket is not connected yet

//     const handleBandwidth = ({ bandwidth, time }) => {
//       setBandwidthData((prev) => [
//         ...prev.slice(-29), // Keep last 30 data points
//         { time, bandwidth },
//       ]);
//     };

//     socket.on("bandwidthUsage", handleBandwidth);

//     return () => {
//       socket.off("bandwidthUsage", handleBandwidth);
//     };
//   }, []);

//   return (
//     <div className="bg-gray-800 rounded-md border border-gray-400 col-span-2 col-start-3 row-start-2 p-4 flex flex-col justify-between h-80">
//       {/* Header */}
//       <div className="flex justify-between items-center mb-2">
//         <h6 className="text-sm text-gray-400 font-medium">
//           Bandwidth Usage (KB)
//         </h6>

//         {/* Range buttons */}
//         <div className="space-x-2">
//           {["1H", "6H", "24H"].map((label) => (
//             <button
//               key={label}
//               onClick={() => setRange(label)}
//               className={`px-2 py-0.5 text-xs rounded ${
//                 range === label
//                   ? "bg-indigo-600 text-white"
//                   : "bg-gray-700 text-gray-300 hover:bg-gray-600"
//               }`}
//             >
//               {label}
//             </button>
//           ))}
//         </div>
//       </div>

//       {/* Chart */}
//       <ResponsiveContainer width="100%" height="100%">
//         <BarChart data={bandwidthData}>
//           <XAxis dataKey="time" tick={{ fontSize: 10 }} />
//           <YAxis tick={{ fontSize: 10 }} />
//           <Tooltip />
//           <Bar dataKey="bandwidth" fill="#4F46E5" />
//         </BarChart>
//       </ResponsiveContainer>
//     </div>
//   );
// };

// export default BandwidthChart;


import { useEffect, useState } from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";
import { getSocket } from "../../utils/socket"; // use named export

// ✅ Custom Tooltip Component
const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-gray-900 border border-gray-700 rounded-lg shadow-md px-3 py-2 text-xs text-gray-200">
        <p className="font-semibold text-indigo-400">⏱ {label}</p>
        <p className="text-gray-300">
          📶 Bandwidth:{" "}
          <span className="font-semibold text-indigo-300">
            {payload[0].value} KB
          </span>
        </p>
      </div>
    );
  }
  return null;
};

export const BandwidthChart = () => {
  const [bandwidthData, setBandwidthData] = useState([]);

  useEffect(() => {
    const socket = getSocket();
    if (!socket) return; // Prevent running if socket is not connected yet

    const handleBandwidth = ({ bandwidth, time }) => {
      setBandwidthData((prev) => [
        ...prev.slice(-29), // Keep last 30 data points
        { time, bandwidth },
      ]);
    };

    socket.on("bandwidthUsage", handleBandwidth);

    return () => {
      socket.off("bandwidthUsage", handleBandwidth);
    };
  }, []);

  return (
    <div className="bg-gray-800 rounded-md border border-gray-400 col-span-2 col-start-3 row-start-2 p-4 flex flex-col justify-between h-80">
      {/* Header */}
      <div className="flex justify-between items-center mb-2">
        <h6 className="text-sm text-gray-400 font-medium">
          Bandwidth Usage (KB)
        </h6>
      </div>

      {/* Chart */}
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={bandwidthData}>
          <XAxis dataKey="time" tick={{ fontSize: 10, fill: "#9CA3AF" }} />
          <YAxis tick={{ fontSize: 10, fill: "#9CA3AF" }} />
          <Tooltip content={<CustomTooltip />} />
          <Bar dataKey="bandwidth" fill="#4F46E5" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default BandwidthChart;
