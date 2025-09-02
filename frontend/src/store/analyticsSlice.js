

// // src/store/analyticsSlice.js
// import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
// import io from "socket.io-client";

// let socket;

// export const fetchInitialAnalytics = createAsyncThunk(
//     "analytics/fetchInitialAnalytics",
//     async (_, { rejectWithValue, dispatch }) => {
//         try {
//             const token = localStorage.getItem("token");
//             if (!token) return rejectWithValue("no-token");

//             if (!socket) {
//                 socket = io("http://localhost:8000", {
//                     auth: { token },
//                 });

//                 socket.on("clientStats", (data) => {
//                     dispatch(setClientStats(data));  //  use backend values
//                 });

//                 socket.on("totalClients", (count) => {
//                     dispatch(setActiveClients(count));
//                 });
//             }

//             const res = await fetch("http://localhost:8000/api/analytics/my-analytics", {
//                 headers: { Authorization: `Bearer ${token}` },
//             });

//             if (!res.ok) {
//                 const txt = await res.text();
//                 return rejectWithValue(txt || "fetch-failed");
//             }

//             const data = await res.json();
//             return data;
//         } catch (err) {
//             return rejectWithValue(err.message || "network-error");
//         }
//     }
// );

// const dateKey = (d = new Date()) => d.toISOString().slice(0, 10);

// const analyticsSlice = createSlice({
//     name: "analytics",
//     initialState: {
//         totalRequests: 0,
//         todaysRequests: 0,
//         failedRequests: 0,

//         totalClients: 0,
//         activeClients: 0,
//         todaysClients: 0,

//         dailyRequests: {},
//         dailyClients: {},
//         queryTypes: {},   // <--- add this

//         recentActivities: [],

//         status: "idle",
//         error: null,
//     },
//     reducers: {
//         setDailyRequestsFromActivities(state, action) {
//             const activities = action.payload || [];
//             const map = {};
//             activities.forEach((a) => {
//                 try {
//                     const k = new Date(a.timestamp || a.createdAt || a.date).toISOString().slice(0, 10);
//                     map[k] = (map[k] || 0) + 1;
//                 } catch { }
//             });
//             state.dailyRequests = map;
//             const today = dateKey();
//             state.todaysRequests = map[today] || 0;
//             state.recentActivities = activities;
//         },
//         setDailyClients(state, action) {
//             state.dailyClients = action.payload || {};
//             state.totalClients = Object.values(state.dailyClients).reduce((s, v) => s + v, 0);
//             // ⚠️ DO NOT set todaysClients here, backend handles it
//         },
//         setActiveClients(state, action) {
//             state.activeClients = action.payload || 0;
//         },
//         setClientStats(state, action) {
//             const { activeClients = 0, todaysClients = 0 } = action.payload || {};
//             state.activeClients = activeClients;
//             state.todaysClients = todaysClients; // ✅ direct from backend
//         },
//         incrementQueryType(state, action) {
//             const { queryType } = action.payload;
//             if (!queryType) return;
//             state.queryTypes[queryType] = (state.queryTypes[queryType] || 0) + 1;
//         },
//         setQueryTypes(state, action) {
//             state.queryTypes = action.payload || {};
//         },
//     },
//     extraReducers: (builder) => {
//         builder
//             .addCase(fetchInitialAnalytics.pending, (state) => {
//                 state.status = "loading";
//                 state.error = null;
//             })
//             .addCase(fetchInitialAnalytics.fulfilled, (state, action) => {
//                 state.status = "succeeded";
//                 const payload = action.payload || {};

//                 state.totalRequests = payload.totalRequests || 0;
//                 state.totalClients = payload.totalClients || 0;
//                 state.activeClients = payload.activeClients || 0;
//                 state.failedRequests = payload.failedRequests || 0;

//                 // build dailyRequests
//                 const activities = payload.recentActivities || [];
//                 const map = {};
//                 activities.forEach((a) => {
//                     try {
//                         const k = new Date(a.timestamp || a.createdAt || a.date).toISOString().slice(0, 10);
//                         map[k] = (map[k] || 0) + 1;
//                     } catch { }
//                 });
//                 state.dailyRequests = map;
//                 const today = dateKey();
//                 state.todaysRequests = map[today] || 0;

//                 // dailyClients (keep, but don't overwrite todaysClients)
//                 state.dailyClients = payload.dailyClients || {};

//                 // query types from backend if available
//                 if (payload.queryTypes) {
//                     state.queryTypes = payload.queryTypes;
//                 }
//             })
//             .addCase(fetchInitialAnalytics.rejected, (state, action) => {
//                 state.status = "failed";
//                 state.error = action.payload || action.error?.message;
//             });
//     },
// });

// export const {
//     setDailyRequestsFromActivities,
//     setDailyClients,
//     setActiveClients,
//     setClientStats,
//     incrementQueryType,
//     setQueryTypes,
// } = analyticsSlice.actions;

// // selectors
// export const selectTodaysRequests = (state) => state.analytics.todaysRequests || 0;
// export const selectTotalRequests = (state) => state.analytics.totalRequests || 0;
// export const selectFailedRequests = (state) => state.analytics.failedRequests || 0;

// export const selectDailyClients = (state) => state.analytics.dailyClients || {};
// export const selectTodaysClients = (state) => state.analytics.todaysClients || 0;
// export const selectTotalClients = (state) => state.analytics.totalClients || 0;

// export const selectActiveClients = (state) => state.analytics.activeClients || 0;

// export const selectQueryTypes = (state) => state.analytics.queryTypes || {};


// export default analyticsSlice.reducer;




// src/store/analyticsSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import io from "socket.io-client";

let socket;

export const fetchInitialAnalytics = createAsyncThunk(
    "analytics/fetchInitialAnalytics",
    async (_, { rejectWithValue, dispatch }) => {
        try {
            const token = localStorage.getItem("token");
            if (!token) return rejectWithValue("no-token");

            if (!socket) {
                socket = io("http://localhost:8000", { auth: { token } });

                socket.on("clientStats", (data) => {
                    dispatch(setClientStats(data)); // ✅ backend values
                });

                socket.on("totalClients", (count) => {
                    dispatch(setActiveClients(count));
                });

                socket.on("analyticsUpdate", (data) => {
                    if (data?.queryTypes) {
                        dispatch(setQueryTypes(data.queryTypes));
                    }
                });
            }

            const res = await fetch("http://localhost:8000/api/analytics/my-analytics", {
                headers: { Authorization: `Bearer ${token}` },
            });

            if (!res.ok) {
                const txt = await res.text();
                return rejectWithValue(txt || "fetch-failed");
            }

            const data = await res.json();
            return data;
        } catch (err) {
            return rejectWithValue(err.message || "network-error");
        }
    }
);

const dateKey = (d = new Date()) => d.toISOString().slice(0, 10);

const analyticsSlice = createSlice({
    name: "analytics",
    initialState: {
        totalRequests: 0,
        todaysRequests: 0,
        failedRequests: 0,

        totalClients: 0,
        activeClients: 0,
        todaysClients: 0,

        dailyRequests: {},
        dailyClients: {},
        queryTypes: {}, // ✅ stores counts like { A: 10, AAAA: 2, MX: 1 }

        recentActivities: [],

        status: "idle",
        error: null,
    },
    reducers: {
        setDailyRequestsFromActivities(state, action) {
            const activities = action.payload || [];
            const map = {};
            activities.forEach((a) => {
                try {
                    const k = new Date(a.timestamp || a.createdAt || a.date)
                        .toISOString()
                        .slice(0, 10);
                    map[k] = (map[k] || 0) + 1;
                } catch { }
            });
            state.dailyRequests = map;
            const today = dateKey();
            state.todaysRequests = map[today] || 0;
            state.recentActivities = activities;
        },
        setDailyClients(state, action) {
            state.dailyClients = action.payload || {};
            state.totalClients = Object.values(state.dailyClients).reduce(
                (s, v) => s + v,
                0
            );
        },
        setActiveClients(state, action) {
            state.activeClients = action.payload || 0;
        },
        setClientStats(state, action) {
            const { activeClients = 0, todaysClients = 0 } = action.payload || {};
            state.activeClients = activeClients;
            state.todaysClients = todaysClients;
        },
        incrementQueryType(state, action) {
            const { queryType } = action.payload;
            if (!queryType) return;
            state.queryTypes[queryType] =
                (state.queryTypes[queryType] || 0) + 1;
        },
        setQueryTypes(state, action) {
            state.queryTypes = action.payload || {};
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchInitialAnalytics.fulfilled, (state, action) => {
                const payload = action.payload || {};
                state.totalRequests = payload.totalRequests || 0;
                state.failedRequests = payload.failedRequests || 0;
                state.activeClients = payload.activeClients || 0;
                state.totalClients = payload.totalClients || 0;

                // daily requests
                const activities = payload.recentActivities || [];
                const map = {};
                activities.forEach((a) => {
                    try {
                        const k = new Date(a.timestamp || a.createdAt || a.date)
                            .toISOString()
                            .slice(0, 10);
                        map[k] = (map[k] || 0) + 1;
                    } catch { }
                });
                state.dailyRequests = map;
                const today = dateKey();
                state.todaysRequests = map[today] || 0;

                // daily clients
                state.dailyClients = payload.dailyClients || {};

                // ✅ query types from backend
                state.queryTypes = payload.queryTypes || {};
            })
            .addCase(fetchInitialAnalytics.rejected, (state, action) => {
                state.status = "failed";
                state.error = action.payload || action.error?.message;
            });
    },
});

export const {
    setDailyRequestsFromActivities,
    setDailyClients,
    setActiveClients,
    setClientStats,
    incrementQueryType,
    setQueryTypes,
} = analyticsSlice.actions;

// ✅ selectors
export const selectTodaysRequests = (state) => state.analytics.todaysRequests || 0;
export const selectTotalRequests = (state) => state.analytics.totalRequests || 0;
export const selectFailedRequests = (state) => state.analytics.failedRequests || 0;

export const selectDailyClients = (state) => state.analytics.dailyClients || {};
export const selectTodaysClients = (state) => state.analytics.todaysClients || 0;
export const selectTotalClients = (state) => state.analytics.totalClients || 0;

export const selectActiveClients = (state) => state.analytics.activeClients || 0;

export const selectQueryTypes = (state) => state.analytics.queryTypes || {};

export default analyticsSlice.reducer;
