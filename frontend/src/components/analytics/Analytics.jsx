// import React, { useState } from "react";
// import Header from "../dashboard/header/Header";
// import SideMenu from "../dashboard/sidemenu/SideMenu";
// import Memory from "../dashboard/memoryDetails/Memory";
// import { Search, Clock, BarChart3, AlertTriangle, Gauge } from "lucide-react";
// import SuccessRate from "./SuccessRate";
// import TotalQuery from "./TotalQuery";
// import FailRate from "./FailRate";
// import TotalActiveClients from "./TotalActiveClients";
// import QueryVolume from "./QueryVolume";
// import OueryType from "./QueryType";
// import RateTrend from "./RateTrend";
// import TopDomain from "./TopDomain";
// import ClientIP from "./ClientIP";
// import ResponseTime from "./ResponseTime";

// function Analytics() {
//     const [timeRange, setTimeRange] = useState("24H");
//     const [metric, setMetric] = useState("All Metrics");

//     return (
//         <>
//             <div className="flex h-screen overflow-hidden">
//                 {/* Left Sidebar */}
//                 <SideMenu />

//                 {/* Main Content */}
//                 <div className="flex-1 flex flex-col overflow-y-auto bg-gray-900">
//                     <Header />
//                     <Memory />

//                     {/* Filters Section */}
//                     <div className="p-6 bg-gray-800 shadow-md flex items-center gap-4 border-b border-gray-700">
//                         {/* Search Bar */}
//                         <div className="relative w-1/3">
//                             <Search className="absolute left-3 top-2.5 text-gray-400 w-5 h-5" />
//                             <input
//                                 type="search"
//                                 placeholder="Search..."
//                                 className="pl-10 pr-4 py-2 w-full rounded-lg bg-gray-700 text-gray-200 placeholder-gray-400 
//                            focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
//                             />
//                         </div>

//                         {/* Time Range Dropdown */}
//                         <div className="flex items-center gap-2 bg-gray-700 px-3 py-2 rounded-lg border border-gray-600 cursor-pointer hover:bg-gray-600 transition">
//                             <Clock className="w-4 h-4 text-gray-300" />
//                             <select
//                                 value={timeRange}
//                                 onChange={(e) => setTimeRange(e.target.value)}
//                                 className="bg-gray-700 text-gray-200 focus:outline-none cursor-pointer"
//                             >
//                                 <option value="24H">24H</option>
//                                 <option value="7D">7D</option>
//                                 <option value="15D">15D</option>
//                                 <option value="30D">30D</option>
//                             </select>
//                         </div>

//                         {/* Metrics Dropdown */}
//                         <div className="flex items-center gap-2 bg-gray-700 px-3 py-2 rounded-lg border border-gray-600 cursor-pointer hover:bg-gray-600 transition">
//                             <BarChart3 className="w-4 h-4 text-gray-300" />
//                             <select
//                                 value={metric}
//                                 onChange={(e) => setMetric(e.target.value)}
//                                 className="bg-gray-700 text-gray-200 focus:outline-none cursor-pointer"
//                             >
//                                 <option value="all">All Metrics</option>
//                                 <option value="success">Success Rate</option>
//                                 <option value="volume">Query Volume</option>
//                                 <option value="response">Response Time</option>
//                             </select>
//                         </div>

//                         {/* Error Only Button */}
//                         <div className="flex items-center gap-2 bg-gray-700 px-3 py-2 rounded-lg border border-gray-600 cursor-pointer hover:bg-gray-600 transition">
//                             <AlertTriangle className="w-4 h-4 text-red-400" />
//                             <span className="text-gray-200">Error Only</span>
//                         </div>

//                         {/* Slow Queries Button */}
//                         <div className="flex items-center gap-2 bg-gray-700 px-3 py-2 rounded-lg border border-gray-600 cursor-pointer hover:bg-gray-600 transition">
//                             <Gauge className="w-4 h-4 text-yellow-400" />
//                             <span className="text-gray-200">Slow Queries</span>
//                         </div>
//                     </div>

//                     {/* Dashboard Cards Section (Top 4) */}
//                     <div className="p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
//                         <TotalQuery />
//                         <SuccessRate />
//                         <FailRate />
//                         <TotalActiveClients />
//                     </div>


//                     <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-3 -mt-4">
//                         <div className="p-4 h-[400px] flex items-center justify-center">
//                             <QueryVolume />
//                         </div>
//                         <div className="p-4 h-[400px] flex items-center justify-center">
//                             <OueryType />
//                         </div>
//                         <div className=" p-4 h-[400px] flex items-center justify-center">
//                             <RateTrend />
//                         </div>
//                         <div className=" p-4 h-[400px] flex items-center justify-center">
//                             <ClientIP />
//                         </div>
//                         <div className=" p-4 h-[400px] flex items-center justify-center">
//                             <TopDomain />
//                         </div>
//                         <div className=" p-4 h-[400px] flex items-center justify-center">
//                             <ResponseTime />
//                         </div>
//                     </div>
//                 </div>
//             </div>
//         </>
//     );
// }

// export default Analytics;


import React, { useState, useEffect } from "react";
import Header from "../dashboard/header/Header";
import SideMenu from "../dashboard/sidemenu/SideMenu";
import Memory from "../dashboard/memoryDetails/Memory";
import { Search, Clock, BarChart3, AlertTriangle, Gauge } from "lucide-react";
import SuccessRate from "./SuccessRate";
import TotalQuery from "./TotalQuery";
import FailRate from "./FailRate";
import TotalActiveClients from "./TotalActiveClients";
import QueryVolume from "./QueryVolume";
import OueryType from "./QueryType";
import RateTrend from "./RateTrend";
import TopDomain from "./TopDomain";
import ClientIP from "./ClientIP";
import ResponseTime from "./ResponseTime";

// 🔹 Skeleton Card Component
const SkeletonCard = () => (
    <div className="bg-gray-800 rounded-2xl border border-gray-700 p-5 h-40 animate-pulse">
        <div className="h-4 w-1/3 bg-gray-700 rounded mb-4"></div>
        <div className="h-6 w-1/2 bg-gray-700 rounded mb-4"></div>
        <div className="h-2 w-full bg-gray-700 rounded"></div>
    </div>
);

function Analytics() {
    const [timeRange, setTimeRange] = useState("24H");
    const [metric, setMetric] = useState("All Metrics");
    const [loading, setLoading] = useState(true);

    // Simulate loading delay
    useEffect(() => {
        const timer = setTimeout(() => {
            setLoading(false);
        }, 1500);
        return () => clearTimeout(timer);
    }, []);

    return (
        <div className="flex h-screen overflow-hidden">
            {/* Left Sidebar */}
            <SideMenu />

            {/* Main Content */}
            <div className="flex-1 flex flex-col overflow-y-auto bg-gray-900">
                <Header />
                <Memory />

                {/* Filters Section */}
                <div className="p-6 bg-gray-800 shadow-md flex items-center gap-4 border-b border-gray-700">
                    {/* Search Bar */}
                    <div className="relative w-1/3">
                        <Search className="absolute left-3 top-2.5 text-gray-400 w-5 h-5" />
                        <input
                            type="search"
                            placeholder="Search..."
                            className="pl-10 pr-4 py-2 w-full rounded-lg bg-gray-700 text-gray-200 placeholder-gray-400 
                           focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
                        />
                    </div>

                    {/* Time Range Dropdown */}
                    <div className="flex items-center gap-2 bg-gray-700 px-3 py-2 rounded-lg border border-gray-600 cursor-pointer hover:bg-gray-600 transition">
                        <Clock className="w-4 h-4 text-gray-300" />
                        <select
                            value={timeRange}
                            onChange={(e) => setTimeRange(e.target.value)}
                            className="bg-gray-700 text-gray-200 focus:outline-none cursor-pointer"
                        >
                            <option value="24H">24H</option>
                            <option value="7D">7D</option>
                            <option value="15D">15D</option>
                            <option value="30D">30D</option>
                        </select>
                    </div>

                    {/* Metrics Dropdown */}
                    <div className="flex items-center gap-2 bg-gray-700 px-3 py-2 rounded-lg border border-gray-600 cursor-pointer hover:bg-gray-600 transition">
                        <BarChart3 className="w-4 h-4 text-gray-300" />
                        <select
                            value={metric}
                            onChange={(e) => setMetric(e.target.value)}
                            className="bg-gray-700 text-gray-200 focus:outline-none cursor-pointer"
                        >
                            <option value="all">All Metrics</option>
                            <option value="success">Success Rate</option>
                            <option value="volume">Query Volume</option>
                            <option value="response">Response Time</option>
                        </select>
                    </div>

                    {/* Error Only Button */}
                    <div className="flex items-center gap-2 bg-gray-700 px-3 py-2 rounded-lg border border-gray-600 cursor-pointer hover:bg-gray-600 transition">
                        <AlertTriangle className="w-4 h-4 text-red-400" />
                        <span className="text-gray-200">Error Only</span>
                    </div>

                    {/* Slow Queries Button */}
                    <div className="flex items-center gap-2 bg-gray-700 px-3 py-2 rounded-lg border border-gray-600 cursor-pointer hover:bg-gray-600 transition">
                        <Gauge className="w-4 h-4 text-yellow-400" />
                        <span className="text-gray-200">Slow Queries</span>
                    </div>
                </div>

                {/* Dashboard Cards Section (Top 4) */}
                <div className="p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {loading ? (
                        <>
                            <SkeletonCard />
                            <SkeletonCard />
                            <SkeletonCard />
                            <SkeletonCard />
                        </>
                    ) : (
                        <>
                            <TotalQuery />
                            <SuccessRate />
                            <FailRate />
                            <TotalActiveClients />
                        </>
                    )}
                </div>

                {/* Other Graphs */}
                <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-3 -mt-4">
                    <div className="p-4 h-[400px] flex items-center justify-center">
                        <QueryVolume />
                    </div>
                    <div className="p-4 h-[400px] flex items-center justify-center">
                        <OueryType />
                    </div>
                    <div className=" p-4 h-[400px] flex items-center justify-center">
                        <RateTrend />
                    </div>
                    <div className=" p-4 h-[400px] flex items-center justify-center">
                        <ClientIP />
                    </div>
                    <div className=" p-4 h-[400px] flex items-center justify-center">
                        <TopDomain />
                    </div>
                    <div className=" p-4 h-[400px] flex items-center justify-center">
                        <ResponseTime />
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Analytics;
