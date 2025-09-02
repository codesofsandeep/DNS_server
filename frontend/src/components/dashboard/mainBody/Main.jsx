
import React, { useEffect, useState } from "react";
import RequestPerSecond from "../charts/RequestPerSecond";
import BandwidthChart from "../charts/BandwidthChart";
import TotalRequest from "../dashboardboxes/TotalRequest";
import RequestSecond from "../dashboardboxes/RequestSecond";
import AvgResponse from "../dashboardboxes/AvgResponse";
import ActiveClient from "../dashboardboxes/ActiveClient";
import QueryDomain from "../dashboardboxes/QueryDomain";
import RecentActivity from "../dashboardboxes/RecentActivity";
import DummyTraffic from "../../utils/DummyTraffic";
import { connectSocket, disconnectSocket } from "../../utils/socket";
// 🔹 Skeleton Card Component with size variations + shimmer
const SkeletonCard = ({ size = "small" }) => {
    let heightClass = "h-36"; // default small height
    let colClass = "";

    if (size === "large") heightClass = "h-60";
    if (size === "wide") {
        heightClass = "h-80";
        colClass = "col-span-2";
    }

    return (
        <div
            className={`relative bg-gray-800 rounded-2xl border border-gray-700 p-5 overflow-hidden ${heightClass} ${colClass}`}
        >
            {/* shimmer effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-gray-600/20 to-transparent animate-shimmer" />

            {/* placeholder content */}
            <div className="h-4 w-1/3 bg-gray-700 rounded mb-4"></div>
            <div className="h-10 w-1/2 bg-gray-700 rounded mb-4"></div>
            <div className="h-2 w-full bg-gray-700 rounded"></div>
        </div>
    );
};





function Main() {
    const [analyticsData, setAnalyticsData] = useState(null);
    const [socket, setSocket] = useState(null);
    const [loading, setLoading] = useState(true);

    const getDefaultAnalytics = () => ({
        totalRequests: 0,
        successRequests: 0,
        failedRequests: 0,
        averageResponseTime: 0,
        activeClients: 0,
        queryDomains: [],
        recentActivities: [],
        timestamps: { createdAt: new Date().toISOString() },
    });

    useEffect(() => {
        let s = null;
        let initialFetched = false;

        const initializeAnalytics = async () => {
            const token = localStorage.getItem("token");
            const userId = localStorage.getItem("userId");
            if (!token) return console.error("No token found!");

            if (!socket) {
                s = connectSocket(token, userId);
                setSocket(s);
            } else {
                s = socket;
            }

            try {
                const res = await fetch(
                    "http://localhost:8000/api/analytics/my-analytics",
                    {
                        headers: { Authorization: `Bearer ${token}` },
                    }
                );
                const data = res.ok ? await res.json() : getDefaultAnalytics();
                setAnalyticsData({ ...getDefaultAnalytics(), ...data });
                setLoading(false);
                initialFetched = true;
            } catch (err) {
                console.error("Error fetching analytics:", err.message);
                setAnalyticsData(getDefaultAnalytics());
                setLoading(false);
                initialFetched = true;
            }

            s.on("analyticsUpdate", (updatedData) => {
                if (!initialFetched) return;
                setAnalyticsData((prev) => ({
                    ...getDefaultAnalytics(),
                    ...prev,
                    ...updatedData,
                }));
            });

            s.on("initialAnalytics", (initialData) => {
                if (!initialFetched) return;
                setAnalyticsData({ ...getDefaultAnalytics(), ...initialData });
            });
        };

        initializeAnalytics();

        return () => {
            if (s) {
                s.off("analyticsUpdate");
                s.off("initialAnalytics");
            }
            disconnectSocket();
        };
    }, []);

    // 🔹 Skeleton Loading State
    if (loading) {
        return (
            <div className="flex-1 bg-gray-900 flex items-center justify-center p-6 min-h-screen">
                <div className="grid gap-6 w-full grid-cols-[repeat(auto-fit,minmax(180px,1fr))]">
                    <SkeletonCard size="small" />
                    <SkeletonCard size="small" />
                    <SkeletonCard size="small" />
                    <SkeletonCard size="small" />
                    <SkeletonCard size="wide" />
                    <SkeletonCard size="wide" />
                </div>
            </div>
        );
    }

    const startTime = new Date(
        analyticsData?.timestamps?.createdAt || Date.now()
    );
    const requestsPerSecond = Math.round(
        analyticsData.totalRequests / ((Date.now() - startTime) / 1000)
    );

    return (
        <div className="flex-1 bg-gray-900 flex items-center justify-center p-6 min-h-screen">
            <div className="grid gap-6 w-full grid-cols-[repeat(auto-fit,minmax(180px,1fr))]">
                <DummyTraffic socket={socket} />
                <TotalRequest value={analyticsData.totalRequests} />
                <RequestSecond socket={socket} value={requestsPerSecond} />
                <AvgResponse value={analyticsData.averageResponseTime} />
                <ActiveClient value={analyticsData.activeClients} />
                <RequestPerSecond socket={socket} />
                <BandwidthChart />
                <QueryDomain domains={analyticsData.queryDomains} />
                <RecentActivity activities={analyticsData.recentActivities} />
            </div>
        </div>
    );
}

export default Main;
