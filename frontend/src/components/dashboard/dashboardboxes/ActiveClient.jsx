// src/components/dashboardboxes/ActiveClient.jsx
import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
    selectTodaysClients,
    selectActiveClients,
    fetchInitialAnalytics,
} from "../../../store/analyticsSlice";

function ActiveClient() {
    const dispatch = useDispatch();

    const todaysClients = useSelector(selectTodaysClients);
    const activeClients = useSelector(selectActiveClients);

    useEffect(() => {
        dispatch(fetchInitialAnalytics());
    }, [dispatch]);

    const peakCapacity = 100;
    const todayPercent = Math.min((todaysClients / peakCapacity) * 100, 100);

    return (
        <div className="bg-gray-800 rounded-2xl border border-gray-600 p-5 col-span-1 flex flex-col justify-between shadow-md hover:shadow-lg transition-shadow duration-300">
            <h6 className="text-sm text-gray-400 font-medium mb-2">Clients</h6>

            <div className="mt-2 text-sm text-gray-300">
                Active Clients:{" "}
                <span className="font-semibold text-green-400">{activeClients}</span>
            </div>
            <div className="mt-2 text-sm text-gray-300">
                Today’s Clients:{" "}
                <span className="font-semibold text-blue-400">{todaysClients}</span>
            </div>

            <div className="w-full bg-gray-700 h-2 rounded-full mt-2">
                <div
                    className="h-2 rounded-full bg-blue-500 transition-all duration-500"
                    style={{ width: `${todayPercent}%` }}
                />
            </div>
            <p className="text-xs text-gray-500 mt-1">
                {todayPercent.toFixed(0)}% of peak capacity
            </p>
        </div>
    );
}

export default React.memo(ActiveClient);
