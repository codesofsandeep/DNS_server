
// systemStats.js
// This file defines the route for fetching system statistics such as CPU load, memory usage, and network stats.

import express from 'express';
import si from 'systeminformation';

const router = express.Router();

router.get('/stats', async (req, res) => {
    try {
        const cpuLoad = await si.currentLoad();
        const mem = await si.mem();
        const net = await si.networkStats();

        res.json({
            cpu: cpuLoad.currentLoad.toFixed(1),
            memory: ((mem.used / mem.total) * 100).toFixed(1),
            network: (net[0]?.tx_sec / 1024 / 1024).toFixed(2),
        });
    } catch (err) {
        res.status(500).json({ error: 'Failed to fetch system stats' });
    }
});

export default router;
