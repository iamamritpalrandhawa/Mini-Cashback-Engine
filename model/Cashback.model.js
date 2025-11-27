const mongoose = require('mongoose');

const cashbackSchema = new mongoose.Schema({
    purchaseId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Purchase',
        require: true,
        index: true
    },
    userId:
    {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        require: true,
        index: true
    },
    amountCents: {
        type: Number,
        required: true, min: 0
    },
    percentage: { type: Number, required: true },
    status: { type: String, enum: ['pending', 'approved', 'rejected'], default: 'pending', index: true },
    approvedAt: { type: Date },
    createdAt: {
        type: Date,
        default: Date.now
    },
    updatedAt: {
        type: Date,
        default: Date.now
    }
});

const Cashback = mongoose.model('Cashback', cashbackSchema);
module.exports = Cashback;