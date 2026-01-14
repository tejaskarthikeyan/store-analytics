const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');

// Get all products
router.get('/', productController.getAllProducts);

// Get product by productId (example: P1001)
router.get('/:id', productController.getProductById);

// Create new product
router.post('/', productController.createProduct);

// Update product using productId
router.put('/:id', productController.updateProduct);

// Delete product using productId
router.delete('/:id', productController.deleteProduct);

module.exports = router;
