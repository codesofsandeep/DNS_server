// src/components/dashboardboxes/FailRate.jsx
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
    fetchInitialAnalytics,
    selectTotalRequests,
    selectFailedRequests,
} from "../../store/analyticsSlice";
import { FiAlertTriangle } from "react-icons/fi";

const FailRate = () => {
    const dispatch = useDispatch();
    const total = useSelector(selectTotalRequests);
    const failed = useSelector(selectFailedRequests);
    const [loading, setLoading] = useState(true);

    let failRate = 0;
    if (total > 0) {
        failRate = (failed / total) * 100;
    }

    useEffect(() => {
        const fetchData = async (showLoader = false) => {
            if (showLoader) setLoading(true);
            await dispatch(fetchInitialAnalytics());
            setLoading(false);
        };

        fetchData(true); // initial load shows loader
        const interval = setInterval(() => fetchData(false), 10000);
        return () => clearInterval(interval);
    }, [dispatch]);

    return (
        <div className="bg-gray-800 rounded-2xl border border-gray-700 p-5 col-span-1 h-44 flex flex-col justify-between shadow-md hover:shadow-lg transition duration-300">
            {/* Title */}
            <h6 className="text-sm text-gray-400 font-medium">Fail Rate</h6>

            {/* Value + Icon */}
            <div className="flex items-center justify-between">
                {loading ? (
                    <div
                        className="flex items-center gap-2"
                        role="status"
                        aria-live="polite"
                    >
                        <div className="w-5 h-5 border-2 border-yellow-400 border-t-transparent rounded-full animate-spin" />
                        <span className="text-gray-400 text-sm animate-pulse">
                            Loading...
                        </span>
                    </div>
                ) : (
                    <>
                        <h6 className="text-white text-3xl font-bold transition-all duration-500">
                            {failRate.toFixed(1)}%
                        </h6>
                        <FiAlertTriangle
                            className={`text-4xl flex-shrink-0 ${
                                failRate <= 10
                                    ? "text-green-400"
                                    : failRate <= 30
                                    ? "text-yellow-400"
                                    : "text-red-400"
                            }`}
                        />
                    </>
                )}
            </div>

            {/* Indicator Bar */}
            {!loading && (
                <div className="mt-3">
                    <div
                        className="w-full h-2 bg-gray-700 rounded-full overflow-hidden"
                        role="progressbar"
                        aria-valuenow={failRate}
                        aria-valuemin={0}
                        aria-valuemax={100}
                    >
                        <div
                            className={`h-2 rounded-full transition-all duration-700 ease-out ${
                                failRate <= 10
                                    ? "bg-green-500"
                                    : failRate <= 30
                                    ? "bg-yellow-500"
                                    : "bg-red-500"
                            }`}
                            style={{ width: `${failRate}%` }}
                        />
                    </div>
                </div>
            )}
        </div>
    );
};

export default React.memo(FailRate);
