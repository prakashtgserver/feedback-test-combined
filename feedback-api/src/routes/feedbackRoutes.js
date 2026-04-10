const express = require('express');
const router = express.Router();
const { getAllFeedback, createFeedback, getStats } = require('../controllers/feedbackController');

router.get('/stats', getStats);
router.get('/', getAllFeedback);
router.post('/', createFeedback);

module.exports = router;
