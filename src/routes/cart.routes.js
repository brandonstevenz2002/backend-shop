const express = require('express');
const { authRequired } = require('../middlewares/auth.middleware');
const { getCartCtrl, setItemCtrl, removeItemCtrl } = require('../controllers/cart.controller');
const router = express.Router();

router.get('/', authRequired, getCartCtrl);
router.post('/item', authRequired, setItemCtrl);
router.delete('/item/:productId', authRequired, removeItemCtrl);

module.exports = router;
