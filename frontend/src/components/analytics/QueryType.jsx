// src/components/analytics/QueryType.jsx
import React from "react";
import { useSelector } from "react-redux";
import {
    PieChart,
    Pie,
    Tooltip,
    ResponsiveContainer,
    Legend,
    Cell,
} from "recharts";
import { selectQueryTypes } from "../../store/analyticsSlice";

const COLORS = ["#3B82F6", "#10B981", "#F59E0B", "#EF4444", "#8B5CF6", "#EC4899"];

function QueryType() {
    const queryTypes = useSelector(selectQueryTypes) || {};

    const data = Object.entries(queryTypes).map(([type, count]) => ({
        name: type,
        value: Number(count) || 0,
    }));

    const total = data.reduce((sum, d) => sum + d.value, 0);

    if (!data.length) {
        return (
            <div className="bg-gray-900 rounded-xl border border-gray-700 col-span-2 row-span-1 p-4 shadow-md flex items-center justify-center h-[25rem] w-full text-gray-500 text-sm">
                No data yet. Perform some DNS queries 🚀
            </div>
        );
    }

    return (
        <div className="bg-gray-900 rounded-xl border border-gray-700 col-span-2 row-span-1 p-4 shadow-md flex flex-col h-[25rem] w-full">
            {/* Header */}
            <div className="flex justify-between items-center mb-3">
                <h6 className="text-sm text-gray-400 font-medium">Query Types</h6>
            </div>

            {/* Chart */}
            <div className="flex-1 relative">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={data}
                            dataKey="value"
                            nameKey="name"
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={100}
                            paddingAngle={3}
                            cornerRadius={5}
                            labelLine={false}
                            label={({ name, percent }) =>
                                `${name} ${(percent * 100).toFixed(0)}%`
                            }
                        >
                            {data.map((entry, index) => (
                                <Cell
                                    key={`cell-${entry.name}-${index}`}
                                    fill={COLORS[index % COLORS.length]}
                                />
                            ))}
                        </Pie>
                        <Tooltip
                            contentStyle={{
                                backgroundColor: "#1F2937",
                                border: "1px solid #374151",
                                borderRadius: "0.5rem",
                            }}
                            itemStyle={{ color: "#E5E7EB" }}
                            formatter={(value, name) => [`${value} queries`, name]}
                        />
                        <Legend
                            verticalAlign="bottom"
                            height={36}
                            wrapperStyle={{ color: "#9CA3AF", fontSize: "12px" }}
                        />
                    </PieChart>
                </ResponsiveContainer>

                {/* Total in center */}
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                    <span className="text-lg font-semibold text-gray-200">{total}</span>
                    <span className="text-xs text-gray-400">Total Queries</span>
                </div>
            </div>
        </div>
    );
}

export default QueryType;
