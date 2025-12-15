const express = require('express');
const router = express.Router();
const { createRequest, getMyRequests, getAllRequests } = require('../controllers/requestController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.post('/', protect, authorize('ngo'), createRequest);
router.get('/my', protect, authorize('ngo'), getMyRequests);
router.get('/', getAllRequests); // Public or protected? Let's keep public for visibility

module.exports = router;
