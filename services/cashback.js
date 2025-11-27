const Cashback = require('../model/Cashback.model')
const Purchase = require('../model/Purchase.model')
const mongoose = require('mongoose')
async function calculateCashbackAmount(amountCents, percentage) {
    return Math.round(amountCents * percentage);
}
async function createCashbackForPurchase({ purchase, percentage }) {
    const amountCents = await calculateCashbackAmount(purchase.amountCents, percentage);
    const cb = new Cashback({
        purchaseId: purchase._id,
        userId: purchase.userId,
        amountCents,
        percentage,
        status: 'pending',
    })
    await cb.save()
    return cb;
}

async function approveCashbackByPurchase(purchaseId) {
    if (!mongoose.Types.ObjectId.isValid(purchaseId)) throw Object.assign(new Error('Invalid purchaseId'), { status: 400 });
    const cb = await Cashback.findOne({ purchaseId });
    if (!cb) {
        const err = new Error('Cashback not found for purchase');
        err.status = 404
        throw err;
    }
    if (cb.status === 'approved') {
        return cb;
    }
    if (cb.status == 'rejected') {
        const err = new Error('Cashback is rejected and cannot be approved');
        err.status = 409;
        throw err;
    }
    cb.status = 'approved';
    cb.approvedAt = new Date();
    await cb.save();
    return cb;
}
module.exports = { createCashbackForPurchase, approveCashbackByPurchase }