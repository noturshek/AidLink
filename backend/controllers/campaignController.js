const Campaign = require('../models/Campaign');

// @desc    Create a new campaign
// @route   POST /api/campaigns
// @access  Private (Corporate)
const createCampaign = async (req, res) => {
    const { title, description, targetAmount, duration } = req.body;

    try {
        const campaign = new Campaign({
            corporateId: req.user._id,
            title,
            description,
            targetAmount,
            duration,
        });

        const savedCampaign = await campaign.save();
        res.status(201).json(savedCampaign);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get all campaigns
// @route   GET /api/campaigns
// @access  Public
const getAllCampaigns = async (req, res) => {
    try {
        const campaigns = await Campaign.find().populate('corporateId', 'name');
        res.json(campaigns);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get single campaign by ID with donations
// @route   GET /api/campaigns/:id
// @access  Public
const getCampaignById = async (req, res) => {
    try {
        const campaign = await Campaign.findById(req.params.id).populate('corporateId', 'name email');

        if (!campaign) {
            return res.status(404).json({ message: 'Campaign not found' });
        }

        // Fetch donations for this campaign
        // Note: Assuming Donation model has 'campaignId' field
        const Donation = require('../models/Donation');
        const donations = await Donation.find({ campaignId: req.params.id }).populate('donorId', 'name');

        res.json({ campaign, donations });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { createCampaign, getAllCampaigns, getCampaignById };
