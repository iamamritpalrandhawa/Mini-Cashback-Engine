const mongoose = require('mongoose');

const PurchaseSchema = new mongoose.Schema({
    userId:
    {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        require: true,
        index: true
    },
    store: {
        type: String, require: true
    },
    amountCents: {
        type: Number,
        required: true,
        min: 1
    },
    currency: {
        type: String, default: 'USD'
    },
    externalRef: {
        type: String, index: true
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

const purchase = mongoose.model('Purchase', PurchaseSchema);
module.exports = purchase;