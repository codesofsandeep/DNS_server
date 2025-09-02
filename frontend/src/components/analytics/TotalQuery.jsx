// src/components/dashboardboxes/TotalQuery.jsx
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { FiDatabase } from "react-icons/fi";
import {
    selectTotalRequests,
    fetchInitialAnalytics,
} from "../../store/analyticsSlice";

function TotalQuery() {
    const dispatch = useDispatch();
    const totalRequests = useSelector(selectTotalRequests);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async (showLoader = false) => {
            if (showLoader) setLoading(true);
            await dispatch(fetchInitialAnalytics());
            setLoading(false);
        };

        fetchData(true); // initial load with loader
        const interval = setInterval(() => fetchData(false), 5000);
        return () => clearInterval(interval);
    }, [dispatch]);

    // Example scaling for the progress bar (max 50k queries)
    const maxQueries = 50000;
    const barPercentage = Math.min((totalRequests / maxQueries) * 100, 100);

    return (
        <div className="bg-gray-800 rounded-2xl border border-gray-600 p-4 col-span-1 h-44 flex flex-col justify-between shadow-md hover:shadow-lg transition-shadow duration-300">
            {/* Title */}
            <h6 className="text-sm text-gray-400 font-medium">Total Queries</h6>

            {/* Value + Icon */}
            <div className="flex items-center justify-between">
                {loading ? (
                    <div
                        className="flex items-center gap-2"
                        role="status"
                        aria-live="polite"
                    >
                        <div className="w-5 h-5 border-2 border-blue-400 border-t-transparent rounded-full animate-spin" />
                        <span className="text-gray-400 text-sm animate-pulse">
                            Loading...
                        </span>
                    </div>
                ) : (
                    <>
                        <h6 className="text-white text-2xl font-semibold">
                            {Number(totalRequests).toLocaleString()}
                        </h6>
                        <FiDatabase className="text-3xl text-blue-400" />
                    </>
                )}
            </div>

            {/* Indicator bar */}
            {!loading && (
                <div className="w-full h-2 bg-gray-700 rounded-full mt-2 overflow-hidden">
                    <div
                        className="h-full bg-blue-500 transition-all duration-700 ease-out"
                        style={{ width: `${barPercentage}%` }}
                    />
                </div>
            )}
        </div>
    );
}

export default React.memo(TotalQuery);
