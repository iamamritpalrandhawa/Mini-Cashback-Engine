const Cashback = require('../model/Cashback.model')
const Purchase = require('../model/Purchase.model')
const { validationResult } = require('express-validator')
const { approveCashbackByPurchase } = require('../services/cashback')

async function approveCashback(req, res, next) {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() })
        const { purchaseId } = req.body;
        const purchase = await Purchase.findById(purchaseId);
        if (!purchase) return res.status(404).json({ error: 'purchase not found' });
        const cb = await approveCashbackByPurchase(purchaseId);
        return res.json({ cashback: cb });
    } catch (err) {
        next(err);
    }
}
async function getUserCashbacks(req, res, next) {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() })
        const { userId } = req.params;
        const status = req.query.status;
        const page = Math.max(1, parseInt(req.query.page || '1', 10));
        const limit = Math.min(100, parseInt(req.query.limit || '20', 10));
        const sort = req.query.sort || '-createdAt';
        const fliter = { userId };
        if (status) fliter.status = status;
        const total = await Cashback.countDocuments(fliter);
        const items = await Cashback.find(fliter).sort(sort).populate('purchaseId', 'store ammountCents currency externalRef createdAt');
        res.json({
            meta: { total, page, limit },
            data: items
        })
    } catch (err) {
        next(err);
    }
}
module.exports = { approveCashback, getUserCashbacks };