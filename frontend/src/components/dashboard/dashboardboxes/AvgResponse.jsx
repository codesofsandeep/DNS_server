// AvgResponse.jsx
import React, { useEffect, useState, useRef } from 'react';
import clock from '../../../assets/images/clock.png';
import { FiArrowDown } from 'react-icons/fi';
import { getSocket } from '../../utils/socket';

export default function AvgResponse() {
    const [avgTime, setAvgTime] = useState(null);
    const lastValueRef = useRef(0);

    useEffect(() => {
        const socket = getSocket();
        if (!socket) return;

        const handleResponse = (time) => {
            if (typeof time === 'number' && !isNaN(time)) {
                // update only if different from last value
                if (time !== lastValueRef.current) {
                    lastValueRef.current = time;
                    setAvgTime(time);
                }
            }
        };

        socket.on('averageResponseTime', handleResponse);

        return () => {
            socket.off('averageResponseTime', handleResponse);
        };
    }, []);

    return (
        <div className="bg-gray-800 rounded-2xl border border-gray-600 p-4 col-span-1 h-36 flex flex-col justify-between shadow-md transition-all duration-300 hover:shadow-lg">
            {/* Title */}
            <h6 className="text-sm text-gray-400 font-medium">Avg Response Time</h6>

            {/* Value + Icon */}
            <div className="flex items-center justify-between">
                <h6
                    className="text-white text-2xl font-bold transition-transform duration-500 ease-in-out"
                    key={avgTime} // small animation on value change
                >
                    {avgTime !== null ? `${Math.round(avgTime)} ms` : "-- ms"}
                </h6>
                <img
                    src={clock}
                    alt="Clock"
                    className="w-10 h-10 opacity-90 animate-pulse"
                />
            </div>

            {/* Live Indicator */}
            <div className="flex items-center text-green-500">
                <FiArrowDown className="text-lg mr-1 animate-bounce" />
                <p className="text-sm font-medium">Live</p>
            </div>
        </div>
    );
}
