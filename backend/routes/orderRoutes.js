const express = require('express');
const orderController = require('../controllers/orderController');

const router = express.Router();

router.get('/', orderController.getOrders);
router.get('/:id', orderController.getOrderDetails);
router.post('/', orderController.placeOrder);

module.exports = router;
