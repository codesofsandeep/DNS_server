// routes/analytics.js
const express = require('express');
const router = express.Router();
const { getMyAnalytics , getQueryLogs  } = require('../controllers/analyticsController');
const protect = require('../middlewares/protect'); 
const UserAnalytics = require('../models/UserAnalytics');


router.get('/my-analytics', protect, getMyAnalytics);

router.get('/query-logs', protect, getQueryLogs); 

module.exports = router;
