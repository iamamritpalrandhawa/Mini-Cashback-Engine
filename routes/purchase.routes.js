const express = require('express');
const router = express.Router();
const { createPurchase } = require('../controllers/purchase.controller')
const { createPurchaseValidators } = require('../utils/validators')
router.post('/', createPurchaseValidators, createPurchase);

module.exports = router;