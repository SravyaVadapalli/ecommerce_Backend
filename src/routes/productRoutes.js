const express = require('express');
const router = express.Router();
const {
  getProducts,
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct
} = require('../controllers/productController');
const { protect, authorize } = require('../middleware/auth');
const { productValidationRules, validateRequest } = require('../middleware/validation');
const { limiter } = require('../middleware/rateLimiter');

router.get('/', limiter, getProducts);
router.get('/:id', getProduct);
router.post('/', protect, authorize('admin'), productValidationRules(), validateRequest, createProduct);
router.put('/:id', protect, authorize('admin'), updateProduct);
router.delete('/:id', protect, authorize('admin'), deleteProduct);

module.exports = router;