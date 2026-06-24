const express = require('express');
const productController = require('../controllers/productController');
const upload = require('../middleware/uploadMiddleware');

const router = express.Router();

router.post('/', upload.single('pro_pic'), productController.createProduct);
router.get('/', productController.getProducts);
router.post('/by-category', productController.getProductsByCategory);

module.exports = router;
