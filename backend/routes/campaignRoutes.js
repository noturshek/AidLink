const express = require('express');
const router = express.Router();
const { createCampaign, getAllCampaigns, getCampaignById } = require('../controllers/campaignController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.post('/', protect, authorize('corporate'), createCampaign);
router.get('/', getAllCampaigns);
router.get('/:id', getCampaignById);

module.exports = router;
