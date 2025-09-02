

// export default SocketManager;
import React, { useEffect } from "react";
import { useDispatch } from "react-redux";
import {
    fetchInitialAnalytics,
    // incrementToday,
    setDailyRequestsFromActivities,
    setActiveClients,
    setClientStats,
    incrementQueryType,
} from "../../store/analyticsSlice";
import { connectSocket } from "../utils/socket";

const SocketManager = () => {
    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(fetchInitialAnalytics());

        const token = localStorage.getItem("token");
        const userId = localStorage.getItem("userId");
        if (!token) return;

        const socket = connectSocket(token, userId);


        // --- Initial analytics from backend
        const onInitial = (initialData) => {
            if (!initialData) return;
            if (initialData.recentActivities) {
                dispatch(setDailyRequestsFromActivities(initialData.recentActivities));
            }
            if (typeof initialData.activeClients === "number") {
                dispatch(setActiveClients(initialData.activeClients));
            }
        };

        // --- Client stats (✅ backend source of truth)
        const onClientStats = ({ activeClients, todaysClients }) => {
            dispatch(setClientStats({ activeClients, todaysClients }));
        };

        // --- Active client updates (if backend emits separately)
        const onTotalClients = (count) => {
            dispatch(setActiveClients(count));
        };

        const onDnsQueryLog = (log) => {
            if (log?.queryType) {
                dispatch(incrementQueryType({ queryType: log.queryType }));
            }
        };

        socket.on("dnsQueryLog", onDnsQueryLog);
        // socket.on("dnsQueryLog", onDnsQueryLog);
        socket.on("initialAnalytics", onInitial);
        socket.on("clientStats", onClientStats);
        socket.on("totalClients", onTotalClients);

        return () => {
            socket.off("dnsQueryLog", onDnsQueryLog);
            // socket.off("dnsQueryLog", onDnsQueryLog);
            socket.off("initialAnalytics", onInitial);
            socket.off("clientStats", onClientStats);
            socket.off("totalClients", onTotalClients);
            if (socket?.disconnect) socket.disconnect();
        };
    }, [dispatch]);

    return null;
};

export default SocketManager;           