const express = require('express');
const { createProduct, getAllProduct } = require('../controllers/productController');

const router = express.Router();

router.get('/', getAllProduct);
router.post('/', createProduct);

module.exports = router;