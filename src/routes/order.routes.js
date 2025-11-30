const express = require('express');
const { authRequired } = require('../middlewares/auth.middleware');
const { checkoutCtrl, myOrdersCtrl } = require('../controllers/order.controller');
const router = express.Router();

router.post('/checkout', authRequired, checkoutCtrl);
router.get('/mine', authRequired, myOrdersCtrl);

module.exports = router;
