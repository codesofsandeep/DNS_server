// src/components/QueryVolume.js
import React from "react";
import { useSelector } from "react-redux";
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
} from "recharts";
import { selectTodaysRequests, selectTotalRequests } from "../../store/analyticsSlice";

function QueryVolume() {
    const dailyRequests = useSelector((state) => state.analytics.dailyRequests || {});

    // Transform dailyRequests object into recharts-friendly array
    const chartData = Object.entries(dailyRequests).map(([date, count]) => ({
        date,
        count,
    }));

    return (
        <div className="bg-gray-900 rounded-xl border border-gray-700 col-span-2 row-span-1 p-4 shadow-md flex flex-col h-[25rem] w-full">
            {/* Header */}
            <div className="flex justify-between items-center mb-3">
                <h6 className="text-sm text-gray-400 font-medium">
                    Query Volume Over Time
                </h6>
            </div>

            {/* Chart */}
            <div className="flex-1">
                {chartData.length > 0 ? (
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={chartData}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                            <XAxis dataKey="date" stroke="#9CA3AF" fontSize={12} />
                            <YAxis stroke="#9CA3AF" fontSize={12} />
                            <Tooltip
                                contentStyle={{ backgroundColor: "#111827", borderColor: "#374151" }}
                                labelStyle={{ color: "#E5E7EB" }}
                            />
                            <Line
                                type="monotone"
                                dataKey="count"
                                stroke="#3B82F6"
                                strokeWidth={2}
                                dot={{ r: 3, fill: "#3B82F6" }}
                            />
                        </LineChart>
                    </ResponsiveContainer>
                ) : (
                    <div className="flex items-center justify-center h-full text-gray-500 text-sm">
                        No data available
                    </div>
                )}
            </div>
        </div>
    );
}

export default QueryVolume;
