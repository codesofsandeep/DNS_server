import React, { useMemo } from "react";
import { FiArrowUp } from "react-icons/fi";
import meter from "../../../assets/images/speedometer.png";

// Utility function to format numbers (e.g., 80500 -> 80.5K, 1200000 -> 1.2M)
const formatNumber = (num) => {
    if (num >= 1e9) return (num / 1e9).toFixed(1) + "B";
    if (num >= 1e6) return (num / 1e6).toFixed(1) + "M";
    if (num >= 1e3) return (num / 1e3).toFixed(1) + "K";
    return num.toString();
};

function RequestSecond({ value }) {
    // Memoized formatted number (avoids recalculating on every render)
    const formattedValue = useMemo(() => formatNumber(value), [value]);

    return (
        <div className="bg-gray-800 rounded-xl border border-gray-700 p-4 shadow-md col-span-1 h-36 ">
            {/* Title */}
            <h6 className="text-xs text-gray-400 font-medium mb-2">
                Requests / Second
            </h6>

            {/* Main value with icon */}
            <div className="flex items-center justify-between mb-2">
                <h6 className="text-white text-2xl font-bold tracking-tight">
                    {formattedValue}
                </h6>
                <img
                    src={meter}
                    alt="Meter"
                    loading="lazy"
                    className="w-10 h-10 object-contain"
                />
            </div>

            {/* Live indicator */}
            <div className="flex items-center text-green-500">
                <FiArrowUp className="text-lg mr-1 animate-bounce" />
                <p className="text-xs font-medium">Live</p>
            </div>
        </div>
    );
}

export default React.memo(RequestSecond);
