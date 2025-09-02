// src/components/dashboardboxes/RecentActivity.jsx
import React, { useEffect, useState, useCallback, useMemo } from "react";
import { RotateCcw, Circle } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { getSocket, connectSocket } from "../../utils/socket";

// Utility function outside component so it's not recreated
const generateRandomIP = () =>
    `${Math.floor(Math.random() * 256)}.${Math.floor(Math.random() * 256)}.${Math.floor(
        Math.random() * 256
    )}.${Math.floor(Math.random() * 256)}`;

// Extracted row component for memoization
const ActivityRow = React.memo(({ item }) => {
    const isSuccess = item.status?.toLowerCase() === "success";

    return (
        <div className="flex items-center justify-between text-sm text-gray-300 py-1.5 hover:bg-gray-700 px-2 rounded">
            {/* Domain + Type + IP */}
            <div className="flex flex-col">
                <span className="font-medium">{item.domain}</span>
                <span className="text-xs text-gray-400">
                    {item.time} • {item.type} • {item.ip}
                </span>
            </div>

            {/* Status */}
            <div className="flex items-center space-x-2">
                <Circle
                    size={10}
                    className={isSuccess ? "text-green-500" : "text-red-500"}
                    fill={isSuccess ? "green" : "red"}
                />
                <span
                    className={`text-xs font-semibold px-2 py-0.5 rounded ${isSuccess ? "bg-green-600 text-white" : "bg-red-600 text-white"
                        }`}
                >
                    {item.status}
                </span>
            </div>
        </div>
    );
});

function RecentActivity() {
    const [logs, setLogs] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        connectSocket();
        const socket = getSocket();
        if (!socket) return;

        const handleLog = (log) => {
            const newLog = {
                domain: log.domain,
                time: new Date().toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                    second: "2-digit",
                }),
                type: log.type || "A", // Use backend type if available
                ip: generateRandomIP(),
                status: log.status || "Success",
            };

            setLogs((prev) => [newLog, ...prev].slice(0, 20)); // keep last 20
        };

        socket.on("dnsQueryLog", handleLog);
        return () => socket.off("dnsQueryLog", handleLog);
    }, []);

    const handleRefresh = useCallback(() => setLogs([]), []);

    // Memoize rows to avoid regenerating every render
    const rows = useMemo(
        () =>
            logs.map((item, idx) => <ActivityRow key={`${item.domain}-${idx}`} item={item} />),
        [logs]
    );

    return (
        <div className="bg-gray-800 rounded-md border border-gray-400 col-span-2 p-4 h-60 flex flex-col w-full">
            {/* Header */}
            <div className="flex justify-between items-center mb-3">
                <h6 className="text-white text-base font-semibold">Recent Activity</h6>
                <div className="flex items-center space-x-2">
                    <RotateCcw
                        size={16}
                        className="text-gray-400 cursor-pointer hover:text-white transition"
                        onClick={handleRefresh}
                        title="Refresh Activity"
                    />
                    <button
                        onClick={() => navigate("/analytics")}
                        className="text-indigo-400 text-xs font-medium hover:underline"
                    >
                        See All
                    </button>
                </div>
            </div>

            {/* Activity List */}
            <div className="flex-grow overflow-y-auto scrollbar-custom">
                {logs.length > 0 ? (
                    rows
                ) : (
                    <p className="text-center text-gray-500 text-sm mt-2">
                        No recent activity
                    </p>
                )}
            </div>
        </div>
    );
}

export default RecentActivity;
