const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/authMiddleware');
const Donation = require('../models/Donation');
const Request = require('../models/Request');
const Campaign = require('../models/Campaign');
const User = require('../models/User');

// @desc    Get Admin Stats
// @route   GET /api/admin/stats
// @access  Private (Admin)
router.get('/stats', protect, authorize('admin'), async (req, res) => {
    try {
        const totalDonations = await Donation.countDocuments();
        const totalRequests = await Request.countDocuments();
        const totalCampaigns = await Campaign.countDocuments();
        const matchedDonations = await Donation.countDocuments({ status: 'matched' });
        const deliveredDonations = await Donation.countDocuments({ status: 'delivered' });
        const totalUsers = await User.countDocuments();

        res.json({
            totalDonations,
            totalRequests,
            totalCampaigns,
            matchedDonations,
            deliveredDonations,
            totalUsers
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// @desc    AI Prediction (Mock)
// @route   GET /api/ai/predict
// @access  Private (Admin)
router.get('/predict', protect, authorize('admin'), (req, res) => {
    // Mock Logic
    const highRiskRegions = [
        { region: "Bihar", reason: "Annual flood cycles detected" },
        { region: "Odisha", reason: "Cyclone warning in coastal areas" },
        { region: "Kerala", reason: "Heavy rainfall patterns observed" },
        { region: "Assam", reason: "River level rising above danger mark" }
    ];

    // Random selection
    const prediction = highRiskRegions[Math.floor(Math.random() * highRiskRegions.length)];

    res.json(prediction);
});

module.exports = router;
