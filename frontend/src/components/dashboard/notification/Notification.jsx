import React, { useState } from 'react';
import notificationIcon from '../../../assets/images/notification.svg';
import './Notification.css';

function Notification() {
    const [open, setOpen] = useState(false);

    const notifications = [
        { id: 1, message: "New DNS query detected", time: "2 mins ago" },
        { id: 2, message: "Server latency alert", time: "10 mins ago" },
        { id: 3, message: "User login from new IP", time: "30 mins ago" },
        { id: 4, message: "New update available", time: "1 hour ago" },
        { id: 5, message: "Admin changed DNS config", time: "Yesterday" },
        { id: 6, message: "Security scan complete", time: "2 days ago" }
    ];

    return (
        <div className="relative">
            <button
                onClick={() => setOpen(!open)}
                className="w-10 h-10 flex items-center justify-center bg-gray-700 hover:bg-gray-600 text-white rounded-full cursor-pointer"
            >
                <img src={notificationIcon} alt="notification" className="w-5 h-5" />
            </button>

            {open && (
                <div className="absolute right-0 mt-2 w-72 bg-gray-800 border border-gray-600 rounded-lg shadow-lg z-50">
                    <div className="p-3 border-b border-gray-600 text-sm font-semibold text-white">
                        Notifications
                    </div>
                    <ul className="max-h-60 overflow-y-auto custom-scrollbar">
                        {notifications.map((note) => (
                            <li key={note.id} className="p-3 text-sm text-gray-200 hover:bg-gray-700">
                                <div className="font-medium">{note.message}</div>
                                <div className="text-xs text-gray-400">{note.time}</div>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
    );
}

export default Notification;
