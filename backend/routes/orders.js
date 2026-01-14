const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orderController');

// Get all orders
router.get('/', orderController.getAllOrders);

// Get analytics (must come BEFORE :id)
router.get('/analytics', orderController.getOrderAnalytics);

// Get order by orderId (example: O2001)
router.get('/:id', orderController.getOrderById);

// Create new order
router.post('/', orderController.createOrder);

// Initialize sample data
router.post('/initialize', orderController.initializeData);

module.exports = router;
