const express = require('express');
const router = express.Router();
const { approveCashbackByPurchase } = require('../services/cashback')
const Purchase = require('../model/Purchase.model')
const WEBHOOKSECERT = 'change-me';

router.post('/payment', express.json(), async (req, res, next) => {
    try {
        const header = req.header('X-WEBHOOK-SECRET');
        if (!header || header != WEBHOOKSECERT) {
            return res.status(401).json({ error: 'unauthorized webhook' });
        }
        const { event, purchaseId } = req.body;
        if (event !== 'payment_success') return res.status(400).json({ error: 'unsupported event' });
        const purchase = await Purchase.findById(purchaseId);
        if (!purchase) return res.status(404).json({ error: 'purchasee not found' });
        const cb = await approveCashbackByPurchase(purchaseId);
        return res.json({ success: true, cashback: cb });

    } catch (err) {
        next(err);
    }
})
module.exports = router;