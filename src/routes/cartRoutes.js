const express = require('express');
const router = express.Router();
const {
  getCart,
  addToCart,
  updateCartItem,
  removeFromCart,
  clearCart
} = require('../controllers/cartController');
const { protect } = require('../middleware/auth');
const { cartValidationRules, validateRequest } = require('../middleware/validation');

router.use(protect); // All cart routes require authentication

router.get('/', getCart);
router.post('/', cartValidationRules(), validateRequest, addToCart);
router.put('/:productId', updateCartItem);
router.delete('/:productId', removeFromCart);
router.delete('/', clearCart);

module.exports = router;