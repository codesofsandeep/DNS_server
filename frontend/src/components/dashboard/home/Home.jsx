import React, { useState, useEffect } from 'react';
import Header from '../header/Header';
import Memory from '../memoryDetails/Memory';
import SideMenu from '../sidemenu/SideMenu';
import Main from '../mainBody/Main';
import { connectSocket, disconnectSocket } from '../../utils/socket';

function Home() {
    const [socket, setSocket] = useState(null);

    useEffect(() => {
        const token = localStorage.getItem('token');
        const userId = localStorage.getItem('userId');
        if (!token) return console.error('No token found!');

        const s = connectSocket(token, userId);
        setSocket(s);

        return () => {
            disconnectSocket();
        };
    }, []);

    if (!socket) {
        return <div className="flex items-center justify-center w-full h-screen text-white">Connecting...</div>;
    }

    return (
        <div className="flex h-screen overflow-hidden">
            {/* Left Sidebar */}
            <SideMenu />

            {/* Main Content */}
            <div className="flex-1 flex flex-col overflow-y-auto bg-gray-100">
                <Header />

                {/* Pass the connected socket */}
                <Memory socket={socket} />

                <div>
                    <Main socket={socket} />
                </div>
            </div>
        </div>
    );
}

export default Home;
