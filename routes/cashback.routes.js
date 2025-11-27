const express = require('express');
const router = express.Router();
const { approveCashback, getUserCashbacks } = require('../controllers/cashback.controller')
const { approveValidators, getUserCashbacksValidators } = require('../utils/validators')
router.post('/approve', approveValidators, approveCashback);
router.get('/users/:userId/cashbacks', getUserCashbacksValidators, getUserCashbacks);

module.exports = router;