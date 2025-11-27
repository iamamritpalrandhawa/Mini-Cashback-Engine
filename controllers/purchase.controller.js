const Purchase = require('../model/Purchase.model')
const User = require('../model/User.model')
const { createCashbackForPurchase } = require('../services/cashback')
const { validationResult } = require('express-validator')
const CASHBACKPERCENT = parseFloat('0.10');
async function createPurchase(req, res, next) {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() })
        const { userId, store, amountCents, currency, externalRef } = req.body;
        const user = await User.findById(userId);
        if (!user) return res.status(404).json({ error: 'User not found' });
        const purchase = new Purchase({ userId, store, amountCents, currency, externalRef });
        await purchase.save();
        try {
            const cashback = await createCashbackForPurchase({ purchase, percentage: CASHBACKPERCENT });
            return res.status(201).json({
                purchase, cashback
            });
        } catch (err) {
            next(err);
        }
    } catch (err) {
        next(err);
    }
}

module.exports = { createPurchase }