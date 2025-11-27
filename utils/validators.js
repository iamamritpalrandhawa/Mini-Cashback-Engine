const { body, param, query } = require('express-validator');
const createPurchaseValidators = [
    body('userId').isMongoId().withMessage('userId must be a valid id'),
    body('store').isString().notEmpty(),
    body('amountCents').isInt({ gt: 0 }).withMessage('amountCents must be a integer > 0'),
    body('currency').optional().isString()
]
const approveValidators = [
    body('purchaseId').isMongoId().withMessage('purchaseId must be a valid id')
]
const getUserCashbacksValidators = [
    param('userId').isMongoId().withMessage('userId  must be a valid id'),
    query('status').optional().isIn(['pending', 'approved', 'rejected']),
    query('page').optional().toInt(),
    query('limit').optional().toInt()
]
module.exports = {
    createPurchaseValidators,
    approveValidators,
    getUserCashbacksValidators
}