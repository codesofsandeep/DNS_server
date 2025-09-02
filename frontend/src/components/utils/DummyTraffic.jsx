import { useEffect } from 'react';
import { getSocket } from './socket';

const sampleDomains = ['google.com', 'cloudflare.com', 'amazon.com', 'microsoft.com', 'facebook.com', 'apple.com', 'netflix.com'];

function DummyTraffic() {
    useEffect(() => {
        const interval = setInterval(() => {
            const s = getSocket();
            if (!s || !s.connected) return;

            const domain = sampleDomains[Math.floor(Math.random() * sampleDomains.length)];
            const responseTime = Math.floor(Math.random() * 100);
            const trend = Math.floor(Math.random() * 20);

            const clientIP = `192.168.1.${Math.floor(Math.random() * 255)}`;

            s.emit('dnsRequest', {
                domain,
                queryType: ['A', 'AAAA', 'MX', 'CNAME', 'TXT' , 'NS'][Math.floor(Math.random() * 5)],
                responseTime,
                trend,
                status: Math.random() > 0.2 ? 'Success' : 'Failed', // 80% success, 20% fail
                clientIP,
            });
        }, 2000);

        return () => clearInterval(interval);
    }, []);

    return null;
}

export default DummyTraffic;
