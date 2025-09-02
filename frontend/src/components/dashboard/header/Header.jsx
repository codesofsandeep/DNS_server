// import React, { useEffect, useState } from 'react';
// import { FiRefreshCw, FiDownload } from 'react-icons/fi';
// import Notification from '../notification/Notification';
// import Profile from '../../profile/Profile';

// function Header() {
//     // Clock update
//     const [time, setTime] = useState(new Date());

//     useEffect(() => {
//         const interval = setInterval(() => setTime(new Date()), 1000);
//         return () => clearInterval(interval);
//     }, []);

//     const formattedTime = time.toLocaleTimeString([], {
//         hour: '2-digit',
//         minute: '2-digit',
//         second: '2-digit',
//     });

//     return (
//         <div className="flex items-center justify-between h-20 px-6 py-2 bg-gray-800 text-white sticky top-0 shadow z-50">
//             {/* Left Side: Title and Subtitle */}
//             <div>
//                 <h1 className="text-2xl font-bold">DNS Server Dashboard</h1>
//                 <p className="text-sm text-gray-300">Real-time monitoring and analytics</p>
//             </div>

//             {/* Right Side */}
//             <div className="flex items-center gap-4">
//                 {/* Clock and Live Monitoring */}
//                 <div className="flex flex-col items-center mr-4">
//                     <h5 className="text-sm">{formattedTime}</h5>
//                     <span className="text-xs text-gray-400">Live monitoring active</span>
//                 </div>

//                 {/* Buttons */}
//                 <button className="flex items-center cursor-pointer gap-2 bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-1 rounded">
//                     <FiRefreshCw size={18} />
//                     Refresh
//                 </button>

//                 <button className="flex items-center gap-2 bg-green-600 hover:bg-green-500 text-white px-4 py-1 rounded">
//                     <FiDownload size={18} />
//                     Export
//                 </button>

//                 <div className="h-10 w-0.5 bg-gray-600"></div>

//                 {/* Notification and Profile */}
//                 <Notification />
//                 <Profile />
//             </div>
//         </div>
//     );
// }

// export default Header;

import React, { useEffect, useState } from 'react';
import { FiRefreshCw, FiDownload } from 'react-icons/fi';
import Notification from '../notification/Notification';
import Profile from '../../profile/Profile';
import './Header.css'; // custom responsive styles

function Header() {
    // Clock update
    const [time, setTime] = useState(new Date());

    useEffect(() => {
        const interval = setInterval(() => setTime(new Date()), 1000);
        return () => clearInterval(interval);
    }, []);

    const formattedTime = time.toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
    });

    return (
        <header className="header">
            {/* Left Side: Title and Subtitle */}
            <div className="header-left">
                <h1 className="header-title">DNS Server Dashboard</h1>
                <p className="header-subtitle">Real-time monitoring and analytics</p>
            </div>

            {/* Right Side */}
            <div className="header-right">
                {/* Clock and Live Monitoring */}
                <div className="header-clock">
                    <h5>{formattedTime}</h5>
                    <span>Live monitoring active</span>
                </div>

                {/* Buttons */}
                <div className="header-buttons">
                    <button className="btn btn-refresh">
                        <FiRefreshCw />
                        <span>Refresh</span>
                    </button>

                    <button className="btn btn-export">
                        <FiDownload />
                        <span>Export</span>
                    </button>
                </div>

                {/* Divider */}
                <div className="header-divider"></div>

                {/* Notification and Profile */}
                <div className="header-user">
                    <Notification />
                    <Profile />
                </div>
            </div>
        </header>
    );
}

export default Header;
