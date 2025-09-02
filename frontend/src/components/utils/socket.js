// import { io } from "socket.io-client";

// let socket = null;

// export const connectSocket = (token, userId) => {
//     if (!socket) {
//         socket = io("http://localhost:8000", {
//             auth: { token },
//             autoConnect: true,
//         });

//         socket.on("connect", () => {
//             if (userId) {
//                 socket.emit("joinRoom", userId); // join room for real-time updates
//             }
//         });
//     }
//     return socket;
// };

// export const getSocket = () => socket;

// export const disconnectSocket = () => {
//     if (socket) {
//         socket.disconnect();
//         socket = null;
//     }
// };


// src/components/utils/socket.js
import { io } from "socket.io-client";

let socket = null;

export const connectSocket = (token, userId) => {
    if (!socket) {
        socket = io("http://localhost:8000", {
            transports: ["websocket"],
            auth: { token },
            autoConnect: true,
        });

        socket.on("connect", () => {
            if (userId) socket.emit("joinRoom", userId);
        });
    }
    return socket;
};

export const getSocket = () => socket;

export const disconnectSocket = () => {
    if (socket) {
        socket.disconnect();
        socket = null;
    }
};
