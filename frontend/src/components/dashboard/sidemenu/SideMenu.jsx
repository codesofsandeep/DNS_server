

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    FiChevronLeft,
    FiSettings,
    FiBarChart2,
    FiSearch,
    FiHome,
} from 'react-icons/fi';
import { useLocation, useNavigate } from 'react-router-dom';
import logo from '../../../assets/images/server.png';

function SideMenu() {
    const [isOpen, setIsOpen] = useState(true);
    const navigate = useNavigate();
    const location = useLocation();

    const menuItems = [
        { icon: <FiHome />, label: 'Dashboard', path: '/' },
        { icon: <FiBarChart2 />, label: 'Analytics', path: '/analytics' },
        { icon: <FiSearch />, label: 'Query Logs', path: '/querylogs' },
        { icon: <FiSettings />, label: 'Settings', path: '/settings' },
    ];

    const [activeIndex, setActiveIndex] = useState(0);
    useEffect(() => {
        const current = menuItems.findIndex(item => item.path === location.pathname);
        if (current !== -1) setActiveIndex(current);
    }, [location.pathname]);

    return (
        <motion.div
            animate={{ width: isOpen ? 220 : 70 }}
            transition={{ duration: 0.45, ease: [0.25, 0.8, 0.25, 1] }} // smoother cubic bezier
            className="h-screen bg-gray-800 text-white px-4 py-6 shadow-lg flex flex-col justify-between relative"
        >
            {/* Top Section */}
            <div>
                <div className="flex items-center justify-between mb-10">
                    <AnimatePresence>
                        {isOpen && (
                            <motion.div
                                key="dns-monitor"
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                transition={{ duration: 0.35 }}
                                className="flex items-center gap-2"
                            >
                                <img src={logo} alt="logo" className="w-6 h-6" />
                                <h1 className="text-md font-semibold tracking-wide">DNS Monitor</h1>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {/* Toggle Button */}
                    <motion.div
                        whileHover={{ scale: 1.08 }}
                        whileTap={{ scale: 0.92 }}
                        onClick={() => setIsOpen(!isOpen)}
                        className="absolute right-3 top-6 w-7 h-7 flex items-center justify-center rounded-full border border-gray-500 bg-gray-800 hover:border-blue-400 hover:bg-gray-700 cursor-pointer shadow-md"
                    >
                        <motion.div
                            animate={{
                                rotate: isOpen ? 0 : 180,
                                opacity: 1,
                                scale: 1
                            }}
                            initial={{ opacity: 0.7, scale: 0.9 }}
                            transition={{ duration: 0.45, ease: 'easeInOut' }}
                            className="text-lg text-gray-300"
                        >
                            <FiChevronLeft />
                        </motion.div>
                    </motion.div>
                </div>

                {/* Menu Items */}
                <div className="space-y-3 mt-6">
                    {menuItems.map((item, idx) => (
                        <div
                            key={idx}
                            onClick={() => {
                                setActiveIndex(idx);
                                navigate(item.path);
                            }}
                            className={`flex items-center gap-3 p-2 rounded cursor-pointer transition-all duration-200
                                ${activeIndex === idx
                                    ? 'bg-blue-600 text-white'
                                    : 'hover:bg-gray-700 text-gray-300'
                                }`}
                        >
                            <div className={`text-lg ${activeIndex === idx ? 'text-white' : 'text-gray-400'}`}>
                                {item.icon}
                            </div>
                            <AnimatePresence>
                                {isOpen && (
                                    <motion.span
                                        initial={{ opacity: 0, x: -10 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: -10 }}
                                        transition={{ duration: 0.25 }}
                                        className={`text-sm font-medium ${activeIndex === idx ? 'text-white' : ''}`}
                                    >
                                        {item.label}
                                    </motion.span>
                                )}
                            </AnimatePresence>
                        </div>
                    ))}
                </div>
            </div>

            {/* Bottom Section */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="text-xs text-gray-400 text-center"
                    >
                        <p>© 2025 DNS Monitor</p>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
}

export default SideMenu;
