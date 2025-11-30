const express = require('express');
const { listCtrl, getCtrl } = require('../controllers/product.controller');
const router = express.Router();

router.get('/', listCtrl);
router.get('/:id', getCtrl);

module.exports = router;
