

// src/components/dashboardboxes/QueryDomain.jsx
import React, { useState, useEffect, useMemo, useCallback } from "react";
import { Search, Globe } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { getSocket } from "../../utils/socket";

function QueryDomain() {
    const navigate = useNavigate();
    const [searchTerm, setSearchTerm] = useState("");
    const [queryLogs, setQueryLogs] = useState(new Map()); // store logs as Map for O(1) updates

    useEffect(() => {
        const socket = getSocket();
        if (!socket) return;

        const handleLog = (log) => {
            setQueryLogs((prevLogs) => {
                const newLogs = new Map(prevLogs);
                const existing = newLogs.get(log.domain);

                if (existing) {
                    newLogs.set(log.domain, {
                        ...existing,
                        requests: existing.requests + 1,
                        response: log.response ?? existing.response ?? "—",
                        status: log.status ?? existing.status ?? "Unknown",
                        trend: log.trend ?? existing.trend ?? "—",
                    });
                } else {
                    newLogs.set(log.domain, {
                        domain: log.domain,
                        requests: 1,
                        response: log.response ?? "—",
                        status: log.status ?? "Unknown",
                        trend: log.trend ?? "—",
                    });
                }
                return newLogs;
            });
        };

        socket.on("dnsQueryLog", handleLog);
        return () => socket.off("dnsQueryLog", handleLog);
    }, []);

    // Convert Map to Array only when queryLogs changes
    const logsArray = useMemo(() => Array.from(queryLogs.values()), [queryLogs]);

    // Search filter is memoized for performance
    const filteredData = useMemo(() => {
        if (!searchTerm) return logsArray;
        return logsArray.filter((item) =>
            item.domain?.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }, [logsArray, searchTerm]);

    const handleSearch = useCallback((e) => setSearchTerm(e.target.value), []);

    return (
        <div className="bg-gray-800 rounded-md border border-gray-400 col-span-2 p-4 h-60 flex flex-col w-full">
            {/* Header */}
            <div className="flex justify-between items-center mb-3">
                <h6 className="text-white text-base font-semibold">
                    Top Queried Domains
                </h6>
                <div className="flex items-center space-x-2">
                    <div className="relative">
                        <input
                            type="text"
                            placeholder="Search domain..."
                            value={searchTerm}
                            onChange={handleSearch}
                            className="pl-8 pr-3 py-1.5 text-sm rounded-md bg-gray-700 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                        <Search
                            size={16}
                            className="absolute left-2 top-1/2 transform -translate-y-1/2 text-gray-400"
                        />
                    </div>
                    <button
                        onClick={() => navigate("/querylogs")}
                        className="text-indigo-400 text-xs font-medium hover:underline"
                    >
                        See All
                    </button>
                </div>
            </div>

            {/* Table Headings */}
            <div className="grid grid-cols-5 text-gray-400 text-xs font-semibold border-b border-gray-600 pb-1">
                <div className="text-left">Domain</div>
                <div className="text-center">Requests</div>
                <div className="text-center">Response Time</div>
                <div className="text-center">Status</div>
                <div className="text-center">Trend</div>
            </div>

            {/* Data Rows */}
            <div className="mt-2 flex-grow overflow-y-auto scrollbar-custom space-y-1">
                {filteredData.length > 0 ? (
                    filteredData.map((item) => (
                        <div
                            key={item.domain}
                            className="grid grid-cols-5 items-center text-sm text-gray-300 py-1.5 hover:bg-gray-700 rounded transition-all"
                        >
                            <div className="flex items-center gap-2 text-left">
                                <Globe size={14} className="text-gray-400" />
                                <span>{item.domain}</span>
                            </div>
                            <div className="text-center">
                                {item.requests.toLocaleString()}
                            </div>
                            <div className="text-center">{item.response}</div>
                            <div
                                className={`text-center ${item.status?.toLowerCase() === "success"
                                        ? "text-green-400"
                                        : "text-red-400"
                                    }`}
                            >
                                {item.status}
                            </div>
                            <div className="text-center text-green-300">{item.trend}</div>
                        </div>
                    ))
                ) : (
                    <p className="text-gray-500 text-sm mt-2 text-center">
                        No domains found.
                    </p>
                )}
            </div>
        </div>
    );
}

export default QueryDomain;
