const express = require('express');
const router = express.Router();
const { createDonation, getMyDonations, getAllDonations, updateDonationStatus, verifyPayment } = require('../controllers/donationController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.post('/', protect, authorize('donor'), createDonation);
router.get('/my', protect, authorize('donor'), getMyDonations);
router.get('/', protect, authorize('admin', 'ngo'), getAllDonations);
router.put('/:id/status', protect, authorize('ngo', 'admin', 'corporate'), updateDonationStatus);
router.post('/payment/verify', protect, authorize('donor'), verifyPayment);

module.exports = router;
