

// src/components/dashboardboxes/TotalActiveClients.jsx
import React, { useEffect, useState, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { FiUsers } from "react-icons/fi";
import {
    fetchInitialAnalytics,
    selectActiveClients,
} from "../../store/analyticsSlice";

function TotalActiveClients({ maxClients = 100 }) {
    const dispatch = useDispatch();
    const activeClients = useSelector(selectActiveClients);
    const [loading, setLoading] = useState(true);

    // ✅ Memoize percentage calculation
    const percentage = useMemo(() => {
        return Math.min((activeClients / maxClients) * 100, 100) || 0;
    }, [activeClients, maxClients]);

    useEffect(() => {
        const fetchData = async (showLoader = false) => {
            if (showLoader) setLoading(true);
            await dispatch(fetchInitialAnalytics());
            setLoading(false);
        };

        fetchData(true); // initial load with loader
        const interval = setInterval(() => fetchData(false), 10000);
        return () => clearInterval(interval);
    }, [dispatch]);

    return (
        <div className="bg-gray-800 rounded-2xl border border-gray-700 p-5 col-span-1 h-44 flex flex-col justify-between shadow-md hover:shadow-lg transition duration-300">
            {/* Title */}
            <h6 className="text-sm text-gray-400 font-medium">Active Clients</h6>

            {/* Value + Icon */}
            <div className="flex items-center justify-between">
                {loading ? (
                    <div
                        className="flex items-center gap-2"
                        role="status"
                        aria-live="polite"
                    >
                        <div className="w-5 h-5 border-2 border-green-400 border-t-transparent rounded-full animate-spin" />
                        <span className="text-gray-400 text-sm animate-pulse">
                            Loading...
                        </span>
                    </div>
                ) : (
                    <>
                        <h6 className="text-white text-3xl font-bold transition-all duration-500">
                            {Number(activeClients).toLocaleString()}
                        </h6>
                        <FiUsers className="text-green-400 text-4xl flex-shrink-0" />
                    </>
                )}
            </div>

            {/* Indicator bar */}
            {!loading && (
                <div className="mt-3">
                    <div
                        className="w-full h-2 bg-gray-700 rounded-full overflow-hidden"
                        role="progressbar"
                        aria-valuenow={percentage}
                        aria-valuemin={0}
                        aria-valuemax={100}
                    >
                        <div
                            className="h-2 rounded-full transition-all duration-700 ease-out bg-gradient-to-r from-green-400 to-green-600"
                            style={{ width: `${percentage}%` }}
                        ></div>
                    </div>

                    {/* Percentage label */}
                    <p className="text-xs text-gray-400 mt-2 text-right">
                        {percentage.toFixed(1)}% of {maxClients.toLocaleString()} capacity
                    </p>
                </div>
            )}
        </div>
    );
}

export default React.memo(TotalActiveClients);
