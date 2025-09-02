import React, { useEffect, useState } from 'react';
import cpu from '../../../assets/images/cpu.png';
import memory from '../../../assets/images/ram.png';
import network from '../../../assets/images/local-area-network.png';

function Memory({ socket }) { // receive socket as prop
    const [stats, setStats] = useState({ cpu: '0', memory: '0', network: '0' });

    useEffect(() => {
        if (!socket) {
            console.warn('⚠️ Socket not connected yet');
            return;
        }

        const handleStats = (data) => {
            console.log('📊 Stats received:', data); // debug log
            setStats(data);
        };

        socket.on('systemStats', handleStats);

        return () => {
            socket.off('systemStats', handleStats); // cleanup listener
        };
    }, [socket]); // re-run if socket changes

    return (
        <div className="flex items-center gap-10 bg-gray-800 text-white p-4 border-y border-gray-600 sticky top-[68px] z-40">
            <div className="flex items-center gap-2 text-sm">
                <img src={cpu} alt="CPU" className="w-5 h-5" />
                <p>CPU: <span>{stats.cpu}%</span></p>
            </div>
            <div className="flex items-center gap-2 text-sm">
                <img src={memory} alt="Memory" className="w-5 h-5" />
                <p>Memory: <span>{stats.memory}%</span></p>
            </div>
            <div className="flex items-center gap-2 text-sm">
                <img src={network} alt="Network" className="w-5 h-5" />
                <p>Network: <span>{stats.network} MB/s</span></p>
            </div>
        </div>
    );
}

export default Memory;
