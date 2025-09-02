// controllers/analyticsController.js
const mongoose = require('mongoose');
const UserAnalytics = require('../models/UserAnalytics');

exports.getMyAnalytics = async (req, res) => {
    try {
        const idStr = req.user.id || req.user._id?.toString();
        const userObjectId = new mongoose.Types.ObjectId(idStr);

        const analytics = await UserAnalytics.findOne({ userId: userObjectId });

        if (!analytics) {
            // Return defaults (do NOT create here)
            return res.json({
                userId: userObjectId,
                totalRequests: 0,
                successRequests: 0,
                failedRequests: 0,
                averageResponseTime: 0,
                activeClients: 0,
                queryDomains: [],
                recentActivities: [],
                createdAt: new Date(),
                updatedAt: new Date()
            });
        }

        res.json(analytics);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Failed to fetch analytics' });
    }
};


exports.getQueryLogs = async (req, res) => {
    try {
        const idStr = req.user.id || req.user._id?.toString();
        const userObjectId = new mongoose.Types.ObjectId(idStr);

        const analytics = await UserAnalytics.findOne({ userId: userObjectId });

        if (!analytics || !analytics.recentActivities) {
            return res.json([]);
        }

        res.json(analytics.recentActivities); // send full logs
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Failed to fetch query logs" });
    }
};