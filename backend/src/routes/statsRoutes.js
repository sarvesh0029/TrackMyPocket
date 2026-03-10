const express = require('express');
const router = express.Router();
const statsController = require('../controllers/statsController');
const auth = require('../middleware/auth');

router.get('/summary', auth, statsController.getDashboardSummary);
router.get('/reports', auth, statsController.getReports);

module.exports = router;
