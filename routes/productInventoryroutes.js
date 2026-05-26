const express = require('express');
const router = express.Router();

const productInventoryController = require('../controllers/productInventoryController');

// Create a new product
router.post('/products', productInventoryController.createProduct);

router.get('/products', productInventoryController.getProducts);

router.get('/products/low-stock', productInventoryController.getLowStockProducts);

module.exports = router;