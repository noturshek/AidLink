const mongoose = require('mongoose');

const requestSchema = mongoose.Schema({
    ngoId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    type: {
        type: String,
        enum: ['item', 'monetary'],
        default: 'item',
        required: true
    },
    itemType: { type: String, required: true },
    description: { type: String, required: true },
    quantity: { type: Number, required: true },
    neededWithinDays: { type: Number, required: true },
    expiresAt: { type: Date, required: true },
    status: {
        type: String,
        enum: ['open', 'matched', 'closed', 'expired'],
        default: 'open'
    },
    matchedDonationId: { type: mongoose.Schema.Types.ObjectId, ref: 'Donation' }
}, { timestamps: true });

const Request = mongoose.model('Request', requestSchema);
module.exports = Request;
