

// // utils/logDNSRequest.js
// const mongoose = require('mongoose');
// const UserAnalytics = require('../models/UserAnalytics');

// async function logDNSRequest({ userId, domain, queryType, status, responseTime, clientIP }) {
//     try {
//         const userObjectId = new mongoose.Types.ObjectId(userId);
//         const isSuccess = status?.toLowerCase() === 'success';
//         const rt = typeof responseTime === 'number' ? responseTime : 0;

//         const existing = await UserAnalytics.findOne({ userId: userObjectId });

//         const update = {
//             $inc: {
//                 totalRequests: 1,
//                 successRequests: isSuccess ? 1 : 0,
//                 failedRequests: isSuccess ? 0 : 1
//             },
//             $set: { updatedAt: new Date() },
//             $addToSet: { queryDomains: domain },
//             $push: {
//                 recentActivities: {
//                     domain,
//                     queryType,    // ✅ store it
//                     status,
//                     responseTime: rt,
//                     clientIP,
//                     timestamp: new Date()
//                 }
//             }
//         };

//         // ✅ rolling avg calculation
//         update.$set.averageResponseTime = existing
//             ? ((existing.averageResponseTime * (existing.totalRequests || 0)) + rt) / ((existing.totalRequests || 0) + 1)
//             : rt;

//         const updated = await UserAnalytics.findOneAndUpdate(
//             { userId: userObjectId },
//             update,
//             { upsert: true, new: true }
//         );

//         // ✅ Safe socket emits
//         if (global.io && updated) {
//             const room = userId.toString();
//             global.io.to(room).emit('totalRequestsToday', updated.totalRequests);
//             global.io.to(room).emit('averageResponseTime', updated.averageResponseTime);
//             global.io.to(room).emit('totalClients', updated.activeClients || 0);
//         }

//         return updated;
//     } catch (err) {
//         if (err?.code === 11000) {
//             console.error('Duplicate userId detected — ignoring extra document creation.');
//             return null;
//         }
//         console.error('Error logging DNS request:', err?.message || err);
//         return null;
//     }
// }

// module.exports = logDNSRequest;

const mongoose = require('mongoose');
const UserAnalytics = require('../models/UserAnalytics');

async function logDNSRequest({ userId, domain, queryType = "A", status, responseTime, clientIP }) {
    try {
        const userObjectId = new mongoose.Types.ObjectId(userId);
        const isSuccess = status?.toLowerCase() === 'success';
        const rt = typeof responseTime === 'number' ? responseTime : 0;

        const existing = await UserAnalytics.findOne({ userId: userObjectId });

        const update = {
            $inc: {
                totalRequests: 1,
                successRequests: isSuccess ? 1 : 0,
                failedRequests: isSuccess ? 0 : 1,
                [`queryTypes.${queryType}`]: 1, // ✅ increment per queryType
            },
            $set: { updatedAt: new Date() },
            $addToSet: { queryDomains: domain },
            $push: {
                recentActivities: {
                    domain,
                    queryType,
                    status,
                    responseTime: rt,
                    clientIP,
                    timestamp: new Date(),
                },
            },
        };

        // ✅ rolling avg calculation
        update.$set.averageResponseTime = existing
            ? ((existing.averageResponseTime * (existing.totalRequests || 0)) + rt) / ((existing.totalRequests || 0) + 1)
            : rt;

        const updated = await UserAnalytics.findOneAndUpdate(
            { userId: userObjectId },
            update,
            { upsert: true, new: true }
        );

        // ✅ Emit live update safely
        if (global.io && updated) {
            const room = userId.toString();
            global.io.to(room).emit('analyticsUpdate', {
                queryTypes: Object.fromEntries(updated.queryTypes || []), // convert Map to plain object
                totalRequests: updated.totalRequests,
                failedRequests: updated.failedRequests,
                successRequests: updated.successRequests,
                averageResponseTime: updated.averageResponseTime,
            });
        }

        return updated;
    } catch (err) {
        if (err?.code === 11000) {
            console.error('Duplicate userId detected — ignoring extra document creation.');
            return null;
        }
        console.error('Error logging DNS request:', err?.message || err);
        return null;
    }
}

module.exports = logDNSRequest;
