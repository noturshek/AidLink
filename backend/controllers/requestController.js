const Request = require('../models/Request');
const Donation = require('../models/Donation');

// @desc    Create a new request
// @route   POST /api/requests
// @access  Private (NGO)
const createRequest = async (req, res) => {
    const { itemType, description, quantity, neededWithinDays, type } = req.body;

    try {
        const expiresAt = new Date();
        expiresAt.setDate(expiresAt.getDate() + parseInt(neededWithinDays));

        const request = new Request({
            ngoId: req.user._id,
            itemType,
            description,
            quantity,
            neededWithinDays,
            type: type || 'item',
            expiresAt
        });

        // Automatic Matching Logic
        // Find pending donation for the same item type
        const matchedDonation = await Donation.findOne({
            itemType: itemType,
            status: 'pending',
            type: 'item'
        });

        if (matchedDonation) {
            // Match found
            request.status = 'matched';
            request.matchedDonationId = matchedDonation._id;

            matchedDonation.status = 'matched';
            await matchedDonation.save();
        }

        const savedRequest = await request.save();
        res.status(201).json(savedRequest);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get user API requests
// @route   GET /api/requests/my
// @access  Private (NGO)
const getMyRequests = async (req, res) => {
    try {
        const requests = await Request.find({ ngoId: req.user._id }).populate('matchedDonationId');
        res.json(requests);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get all requests
// @route   GET /api/requests
// @access  Public (or Private)
// Revised for Donor Visibility Logic
const getAllRequests = async (req, res) => {
    try {
        let query = {
            status: 'open',
            expiresAt: { $gt: new Date() }
        };

        const requests = await Request.find(query).populate('ngoId', 'name city pincode');

        // If user is a Donor, Apply Visibility Rules
        if (req.user && req.user.role === 'donor') {
            const donorPincodeStr = req.user.pincode.toString();
            const donorPinVal = parseInt(donorPincodeStr);

            const visibleRequests = requests.filter(request => {
                // Rule 1: Monetary Requests are visible to ALL
                if (request.type === 'monetary') return true;

                // Rule 2: Item Requests - Pincode Proximity Check
                if (request.type === 'item') {
                    if (!request.ngoId || !request.ngoId.pincode) return false; // Safety check
                    const ngoPincodeStr = request.ngoId.pincode.toString();
                    const ngoPinVal = parseInt(ngoPincodeStr);

                    // Proximity Logic: First 3 digits match OR diff <= 1000
                    const isNearby = (donorPincodeStr.substring(0, 3) === ngoPincodeStr.substring(0, 3)) ||
                        (Math.abs(donorPinVal - ngoPinVal) <= 1000);

                    return isNearby;
                }
                return false;
            });

            return res.json(visibleRequests);
        }

        // For non-donors (Admin/NGO/Public), return all (or filtered by role logic if needed)
        res.json(requests);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { createRequest, getMyRequests, getAllRequests };
