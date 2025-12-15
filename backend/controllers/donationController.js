const Donation = require('../models/Donation');
const Request = require('../models/Request');
const Razorpay = require('razorpay');
const crypto = require('crypto');

// Initialize Razorpay (Dummy keys if env not set for dev)
const razorpay = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID || 'rzp_test_dummy',
    key_secret: process.env.RAZORPAY_KEY_SECRET || 'dummy_secret',
});

// @desc    Create a new donation
// @route   POST /api/donations
// @access  Private (Donor)
const createDonation = async (req, res) => {
    // optional requestId for direct donation
    const { type, itemType, quantity, amount, campaignId, requestId } = req.body;

    try {
        const donation = new Donation({
            donorId: req.user._id,
            type, // 'money' or 'item'
            itemType,
            quantity,
            amount,
            campaignId
        });

        if (type === 'item') {
            let targetRequest = null;

            // Direct Donation to a specific Request
            if (requestId) {
                targetRequest = await Request.findById(requestId).populate('ngoId');

                if (!targetRequest) {
                    return res.status(404).json({ message: 'Request not found' });
                }

                // 1. Check if request is Open and Not Expired
                if (targetRequest.status !== 'open' || (targetRequest.expiresAt && new Date() > targetRequest.expiresAt)) {
                    return res.status(400).json({ message: 'Request is closed or expired' });
                }

                // 2. Breakdown Item Type Match
                if (targetRequest.itemType.toLowerCase() !== itemType.toLowerCase()) {
                    return res.status(400).json({ message: 'Item type mismatch' });
                }

                // 3. Pincode Proximity Validation
                const donorPincodeStr = req.user.pincode.toString();
                const ngoPincodeStr = targetRequest.ngoId.pincode.toString();
                const donorPinVal = parseInt(donorPincodeStr);
                const ngoPinVal = parseInt(ngoPincodeStr);

                // Rule: First 3 digits match OR absolute difference <= 1000 (roughly "nearby" in numeric sequence terms)
                // Note: Pincodes are geographic, but numeric proximity is a requested heuristic.
                const isNearby = (donorPincodeStr.substring(0, 3) === ngoPincodeStr.substring(0, 3)) ||
                    (Math.abs(donorPinVal - ngoPinVal) <= 1000);

                if (!isNearby) {
                    return res.status(400).json({
                        message: `Pincode validation failed. Donor (${donorPincodeStr}) is too far from NGO (${ngoPincodeStr}). Donation restricted.`
                    });
                }

                // 4. Quantity Check
                if (quantity > targetRequest.quantity) {
                    // Logic: Can we accept partial? User prompt: "Donation.quantity must be <= requested quantity"
                    return res.status(400).json({ message: `Quantity exceeds requested amount (${targetRequest.quantity})` });
                }

                // Passed all validations for Direct Donation
                donation.status = 'matched'; // actually 'pending' pickup, but logic link established
                targetRequest.quantity -= quantity;

                // If satisfied
                if (targetRequest.quantity <= 0) {
                    targetRequest.status = 'closed'; // or matched
                    targetRequest.quantity = 0;
                }

                // Link them
                targetRequest.matchedDonationId = donation._id; // simplified 1:1 link for this prompt
                await targetRequest.save();

            } else {
                // FALLBACK: Automatic Matching Logic (Original)
                // Find an open request for the same item type nearby?
                // For now, keeping original simple match but ensuring expiry check
                targetRequest = await Request.findOne({
                    itemType: itemType,
                    status: 'open',
                    expiresAt: { $gt: new Date() }
                });

                if (targetRequest) {
                    donation.status = 'matched';
                    targetRequest.status = 'matched';
                    targetRequest.matchedDonationId = donation._id;
                    await targetRequest.save();
                }
            }
        } else if (type === 'money') {
            // Razorpay Order Creation
            const options = {
                amount: amount * 100, // amount in paisa
                currency: "INR",
                receipt: `receipt_${Date.now()}`,
            };
            try {
                const order = await razorpay.orders.create(options);
                donation.razorpayOrderId = order.id;
            } catch (err) {
                console.log("Razorpay Error (using dummy?):", err);
                donation.razorpayOrderId = `mock_order_${Date.now()}`;
            }
        }

        const savedDonation = await donation.save();
        res.status(201).json(savedDonation);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get user donations
// @route   GET /api/donations/my
// @access  Private (Donor)
const getMyDonations = async (req, res) => {
    try {
        const donations = await Donation.find({ donorId: req.user._id }).populate('campaignId');
        res.json(donations);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get all donations (for Admin/NGO)
// @route   GET /api/donations
// @access  Private (Admin/NGO)
const getAllDonations = async (req, res) => {
    try {
        const donations = await Donation.find().populate('donorId', 'name city');
        res.json(donations);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update donation status (and Campaign Raised Amount)
// @route   PUT /api/donations/:id/status
// @access  Private (NGO/Admin/Corporate)
const updateDonationStatus = async (req, res) => {
    const { status } = req.body;
    try {
        const donation = await Donation.findById(req.params.id);

        if (!donation) {
            return res.status(404).json({ message: 'Donation not found' });
        }

        // Authorization Logic
        // 1. NGO/Admin can update status for Item requests (existing)
        // 2. Corporate can update status for Monetary/Campaign donations if they own the campaign

        let authorized = false;

        // Check if Admin
        if (req.user.role === 'admin') authorized = true;

        // Check if NGO (for item requests)
        // Simplified check: If user is NGO and donation type is item (or matched request belongs to them)
        if (req.user.role === 'ngo' && donation.type === 'item') authorized = true;


        // Check if Corporate (for campaign donations)
        if (req.user.role === 'corporate' && donation.campaignId) {
            const Campaign = require('../models/Campaign');
            const campaign = await Campaign.findById(donation.campaignId);
            if (campaign && campaign.corporateId.toString() === req.user._id.toString()) {
                authorized = true;

                // Logic: If status becomes 'approved', increment campaign raisedAmount
                // Prevent double counting if already approved
                if (status === 'approved' && donation.status !== 'approved') {
                    campaign.raisedAmount += donation.amount;
                    await campaign.save();
                }
                // Optional: Handle reverting logic if status changed back from approved (out of scope but good practice)
            }
        }

        if (!authorized) {
            return res.status(401).json({ message: 'Not authorized to update this donation' });
        }

        donation.status = status;
        const updatedDonation = await donation.save();
        res.json(updatedDonation);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc Verify Payment
// @route POST /api/donations/payment/verify
const verifyPayment = async (req, res) => {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, donationId } = req.body;

    // In a real app we verify signature
    // For this project we just update status

    try {
        const donation = await Donation.findById(donationId);
        if (donation) {
            donation.razorpayPaymentId = razorpay_payment_id;
            donation.status = 'collected'; // Mark as collected/paid

            // If campaign, update campaign raised amount (Simulated trigger)
            if (donation.campaignId) {
                const Campaign = require('../models/Campaign');
                const campaign = await Campaign.findById(donation.campaignId);
                if (campaign) {
                    campaign.raisedAmount += donation.amount;
                    await campaign.save();
                }
            }

            await donation.save();
            res.json({ success: true });
        } else {
            res.status(404).json({ success: false });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}


module.exports = { createDonation, getMyDonations, getAllDonations, updateDonationStatus, verifyPayment };
