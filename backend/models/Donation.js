const mongoose = require('mongoose');

const donationSchema = mongoose.Schema({
    donorId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    type: { type: String, enum: ['money', 'item'], required: true }, // 'money' or 'item'
    itemType: { type: String }, // e.g., 'Food', 'Clothes'. Required if type is 'item'
    quantity: { type: Number }, // Required if type is 'item'
    amount: { type: Number }, // Required if type is 'money'
    status: {
        type: String,
        enum: ['pending', 'matched', 'collected', 'transit', 'delivered'],
        default: 'pending'
    },
    campaignId: { type: mongoose.Schema.Types.ObjectId, ref: 'Campaign' }, // If monetary donation to a campaign
    razorpayOrderId: { type: String },
    razorpayPaymentId: { type: String },
}, { timestamps: true });

const Donation = mongoose.model('Donation', donationSchema);
module.exports = Donation;
