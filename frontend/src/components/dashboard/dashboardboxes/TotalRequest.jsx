
// import React, { useEffect, useState } from "react";
// import globe from "../../../assets/images/global-network.png";
// import { FiArrowUp } from "react-icons/fi";
// import { connectSocket } from "../../utils/socket";
// import { getAuthToken } from "../../utils/authUtils";

// function TotalRequest() {
//     const [count, setCount] = useState(0);

//     useEffect(() => {
//         let socketInstance;

//         const init = async () => {
//             const token = getAuthToken();
//             if (!token) return;

//             try {
//                 // Load initial total from API
//                 const res = await fetch("http://localhost:8000/api/analytics/my-analytics", {
//                     headers: { Authorization: `Bearer ${token}` },
//                 });
//                 if (!res.ok) return;
//                 const data = await res.json();
//                 setCount(data?.totalRequests || 0);
//             } catch (err) {
//                 console.error("❌ Failed to load initial total requests:", err);
//             }

//             // Connect socket
//             socketInstance = connectSocket(token);

//             socketInstance.on("connect", () => {
//                 console.log("🟢 Socket connected for Total Requests");
//             });

//             // First emit from server when client connects
//             socketInstance.on("initialAnalytics", (analytics) => {
//                 if (analytics?.totalRequests) {
//                     setCount(analytics.totalRequests);
//                 }
//             });

//             // Live updates whenever analytics change
//             socketInstance.on("analyticsUpdate", (analytics) => {
//                 if (analytics?.totalRequests) {
//                     setCount(analytics.totalRequests);
//                 }
//             });
//         };

//         init();

//         return () => {
//             if (socketInstance) {
//                 socketInstance.off("initialAnalytics");
//                 socketInstance.off("analyticsUpdate");
//                 socketInstance.disconnect();
//             }
//         };
//     }, []);

//     return (
//         <div className="bg-gray-800 rounded-lg border border-gray-600 p-4 col-span-1 h-36">
//             <h6 className="text-sm text-gray-400 font-medium mb-1">Total Requests</h6>
//             <div className="flex items-center justify-between mb-1">
//                 <h6 className="text-white text-2xl font-semibold">
//                     {Number(count).toLocaleString()}
//                 </h6>
//                 <img src={globe} alt="Globe" className="w-10 h-10" />
//             </div>
//             <div className="flex items-center text-green-500">
//                 <span className="h-2 w-2 bg-green-500 rounded-full mr-2 animate-pulse"></span>
//                 <FiArrowUp className="text-xl mr-1" />
//                 <p className="text-sm m-0 leading-none">Live</p>
//             </div>
//         </div>
//     );
// }

// export default TotalRequest;


// src/components/dashboardboxes/TotalRequest.jsx
import React, { useEffect } from "react";
import globe from "../../../assets/images/global-network.png";
import { FiArrowUp } from "react-icons/fi";
import { useDispatch, useSelector } from "react-redux";
import { selectTodaysRequests, fetchInitialAnalytics } from "../../../store/analyticsSlice";

function TotalRequest() {
    const dispatch = useDispatch();
    const todaysRequests = useSelector(selectTodaysRequests);

    useEffect(() => {
        dispatch(fetchInitialAnalytics());
        const interval = setInterval(() => {
            dispatch(fetchInitialAnalytics());
        }, 5000);
        return () => clearInterval(interval);
    }, [dispatch]);

    return (
        <div className="bg-gray-800 rounded-lg border border-gray-600 p-4 col-span-1 h-36">
            <h6 className="text-sm text-gray-400 font-medium mb-1">Today’s Requests</h6>
            <div className="flex items-center justify-between mb-1">
                <h6 className="text-white text-2xl font-semibold">
                    {Number(todaysRequests).toLocaleString()}
                </h6>
                <img src={globe} alt="Globe" className="w-10 h-10" />
            </div>
            <div className="flex items-center text-green-500">
                <span className="h-2 w-2 bg-green-500 rounded-full mr-2 animate-pulse"></span>
                <FiArrowUp className="text-xl mr-1" />
                <p className="text-sm m-0 leading-none">Live</p>
            </div>
        </div>
    );
}

export default TotalRequest;
