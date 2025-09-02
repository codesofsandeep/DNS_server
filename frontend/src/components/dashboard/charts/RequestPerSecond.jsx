// import React, { useEffect, useState, useRef, useMemo } from "react";
// import {
//   LineChart,
//   Line,
//   XAxis,
//   YAxis,
//   Tooltip,
//   ResponsiveContainer,
//   CartesianGrid,
// } from "recharts";

// // Chart ranges in seconds
// const RANGES = { "1H": 3600, "6H": 21600, "24H": 86400 };

// function RequestPerSecond({ socket }) {
//   const [range, setRange] = useState("1H");
//   const [data, setData] = useState([]);

//   // Keep raw incoming data outside React state for performance
//   const bufferRef = useRef([]);
//   const rafRef = useRef(null);

//   useEffect(() => {
//     if (!socket) return;

//     const handleRps = (rpsValue) => {
//       const now = Date.now();

//       // push into buffer
//       bufferRef.current.push({
//         time: now,
//         label: new Date(now).toLocaleTimeString([], {
//           hour: "2-digit",
//           minute: "2-digit",
//           second: "2-digit",
//         }),
//         rps: rpsValue,
//       });

//       // schedule batched state update
//       if (!rafRef.current) {
//         rafRef.current = requestAnimationFrame(() => {
//           setData((prev) => {
//             const cutoff = now - RANGES["24H"] * 1000; // keep max 24H history
//             const merged = [...prev, ...bufferRef.current].filter(
//               (d) => d.time >= cutoff
//             );
//             bufferRef.current = [];
//             return merged;
//           });
//           rafRef.current = null;
//         });
//       }
//     };

//     socket.on("requestsPerSecond", handleRps);
//     return () => {
//       socket.off("requestsPerSecond", handleRps);
//       if (rafRef.current) cancelAnimationFrame(rafRef.current);
//     };
//   }, [socket]);

//   // Filter data efficiently for current range
//   const filteredData = useMemo(() => {
//     const now = Date.now();
//     const cutoff = now - RANGES[range] * 1000;
//     return data
//       .filter((d) => d.time >= cutoff)
//       .map((d) => ({
//         time: d.label,
//         rps: d.rps,
//       }));
//   }, [data, range]);

//   return (
//     <div className="bg-gray-900 rounded-xl border border-gray-700 col-span-2 row-start-2 p-4 shadow-md flex flex-col h-80">
//       {/* Header */}
//       <div className="flex justify-between items-center mb-3">
//         <h6 className="text-sm text-gray-400 font-medium">
//           Requests Per Second
//         </h6>
//         <div className="flex space-x-2">
//           {Object.keys(RANGES).map((label) => (
//             <button
//               key={label}
//               onClick={() => setRange(label)}
//               className={`px-2 py-0.5 text-xs rounded-md transition ${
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
//         <LineChart data={filteredData}>
//           <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
//           <XAxis dataKey="time" tick={{ fontSize: 10 }} minTickGap={25} />
//           <YAxis tick={{ fontSize: 10 }} allowDecimals={false} />
//           <Tooltip
//             contentStyle={{
//               backgroundColor: "#111827",
//               border: "1px solid #374151",
//               borderRadius: "6px",
//             }}
//             labelStyle={{ color: "#9CA3AF", fontSize: 12 }}
//             itemStyle={{ color: "#6366F1", fontSize: 12 }}
//             formatter={(value) => [`${value} req/s`, "RPS"]}
//           />
//           <Line
//             type="monotone"
//             dataKey="rps"
//             stroke="#4F46E5"
//             strokeWidth={2}
//             dot={false}
//             isAnimationActive={true}
//             animationDuration={300}
//             animationEasing="ease-out"
//           />
//         </LineChart>
//       </ResponsiveContainer>
//     </div>
//   );
// }

// export default React.memo(RequestPerSecond);


import React, { useEffect, useState, useRef } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

// Keep only max 24h of data
const MAX_RANGE = 86400; // 24 hours in seconds

function RequestPerSecond({ socket }) {
  const [data, setData] = useState([]);

  // Buffer for batching
  const bufferRef = useRef([]);
  const rafRef = useRef(null);

  useEffect(() => {
    if (!socket) return;

    const handleRps = (rpsValue) => {
      const now = Date.now();

      bufferRef.current.push({
        time: now,
        label: new Date(now).toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        }),
        rps: rpsValue,
      });

      if (!rafRef.current) {
        rafRef.current = requestAnimationFrame(() => {
          setData((prev) => {
            const cutoff = now - MAX_RANGE * 1000;
            const merged = [...prev, ...bufferRef.current].filter(
              (d) => d.time >= cutoff
            );
            bufferRef.current = [];
            return merged;
          });
          rafRef.current = null;
        });
      }
    };

    socket.on("requestsPerSecond", handleRps);
    return () => {
      socket.off("requestsPerSecond", handleRps);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [socket]);

  return (
    <div className="bg-gray-900 rounded-xl border border-gray-700 col-span-2 row-start-2 p-4 shadow-md flex flex-col h-80">
      {/* Header */}
      <div className="flex justify-between items-center mb-3">
        <h6 className="text-sm text-gray-400 font-medium">
          Requests Per Second
        </h6>
      </div>

      {/* Chart */}
      <ResponsiveContainer width="100%" height="100%">
        <LineChart
          data={data.map((d) => ({ time: d.label, rps: d.rps }))}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
          <XAxis dataKey="time" tick={{ fontSize: 10 }} minTickGap={25} />
          <YAxis tick={{ fontSize: 10 }} allowDecimals={false} />
          <Tooltip
            contentStyle={{
              backgroundColor: "#111827",
              border: "1px solid #374151",
              borderRadius: "6px",
            }}
            labelStyle={{ color: "#9CA3AF", fontSize: 12 }}
            itemStyle={{ color: "#6366F1", fontSize: 12 }}
            formatter={(value) => [`${value} req/s`, "RPS"]}
          />
          <Line
            type="monotone"
            dataKey="rps"
            stroke="#4F46E5"
            strokeWidth={2}
            dot={false}
            isAnimationActive={true}
            animationDuration={300}
            animationEasing="ease-out"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default React.memo(RequestPerSecond);
