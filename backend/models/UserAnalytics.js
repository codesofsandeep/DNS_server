
// // models/UserAnalytics.js
// const mongoose = require('mongoose');

// const UserAnalyticsSchema = new mongoose.Schema({
//     userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },

//     totalRequests: { type: Number, default: 0 },
//     successRequests: { type: Number, default: 0 },
//     failedRequests: { type: Number, default: 0 },
//     averageResponseTime: { type: Number, default: 0 },
//     activeClients: { type: Number, default: 0 },

//     queryDomains: [String],

//     recentActivities: [{
//         domain: String,
//         queryType: String,   // ✅ NEW FIELD
//         status: String,
//         responseTime: Number,
//         clientIP: String,
//         timestamp: { type: Date, default: Date.now }
//     }]
// }, { timestamps: true, versionKey: false });

// // ⚠️ Removed duplicate index warning
// // UserAnalyticsSchema.index({ userId: 1 }, { unique: true });

// module.exports = mongoose.model('UserAnalytics', UserAnalyticsSchema);


const mongoose = require('mongoose');

const UserAnalyticsSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },

    totalRequests: { type: Number, default: 0 },
    successRequests: { type: Number, default: 0 },
    failedRequests: { type: Number, default: 0 },
    averageResponseTime: { type: Number, default: 0 },
    activeClients: { type: Number, default: 0 },

    queryDomains: [String],

    // ✅ FIX: add queryTypes map to store per-query-type counts
    queryTypes: {
        type: Map,
        of: Number,
        default: {},
    },

    recentActivities: [{
        domain: String,
        queryType: String,
        status: String,
        responseTime: Number,
        clientIP: String,
        timestamp: { type: Date, default: Date.now }
    }]
}, { timestamps: true, versionKey: false });

module.exports = mongoose.model('UserAnalytics', UserAnalyticsSchema);
