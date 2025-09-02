// components/ProfilePanel.jsx
import React, { useState, useEffect, useRef } from 'react';
import { User, LogOut, Settings, HelpCircle } from 'lucide-react';
import { getUser, clearAuthData } from '../utils/authUtils';

import { useNavigate } from 'react-router-dom';

function Profile() {
    const [open, setOpen] = useState(false);
    const [user, setUser] = useState(null);
    const panelRef = useRef();
    const navigate = useNavigate();

    useEffect(() => {
        setUser(getUser());
    }, []);

    useEffect(() => {
        const handleClickOutside = (e) => {
            if (panelRef.current && !panelRef.current.contains(e.target)) {
                setOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleLogout = () => {
        clearAuthData();
        navigate("/signin");
    };

    if (!user) return null;

    return (
        <div className="relative" ref={panelRef}>
            <button
                onClick={() => setOpen(!open)}
                className="flex items-center gap-2 bg-gray-800 text-white px-3 py-1.5 rounded hover:bg-gray-700"
            >
                <User size={18} />
                <span className="text-sm">{user.username}</span>
            </button>

            {open && (
                <div className="absolute right-0 mt-2 w-64 bg-white text-gray-800 rounded shadow-lg z-50 border border-gray-200">
                    <div className="p-4 border-b">
                        <p className="font-semibold">{user.username}</p>
                        <p className="text-sm text-gray-500">{user.email}</p>
                    </div>

                    <div className="flex flex-col p-2">
                        <button className="flex items-center gap-2 px-3 py-2 text-sm hover:bg-gray-100 rounded">
                            <Settings size={16} />
                            Manage Account
                        </button>
                        <button className="flex items-center gap-2 px-3 py-2 text-sm hover:bg-gray-100 rounded">
                            <HelpCircle size={16} />
                            Support
                        </button>
                        <button
                            onClick={handleLogout}
                            className="flex items-center gap-2 px-3 py-2 text-sm hover:bg-gray-100 rounded text-red-600"
                        >
                            <LogOut size={16} />
                            Sign Out
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}

export default Profile;
