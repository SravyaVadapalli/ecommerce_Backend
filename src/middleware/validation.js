const { body, validationResult } = require('express-validator');

const validateRequest = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      errors: errors.array().map(err => ({
        field: err.param,
        message: err.msg
      }))
    });
  }
  next();
};

const userValidationRules = () => {
  return [
    body('name')
      .notEmpty().withMessage('Name is required')
      .isLength({ min: 2, max: 50 }).withMessage('Name must be between 2 and 50 characters'),
    body('email')
      .isEmail().withMessage('Please provide a valid email')
      .normalizeEmail(),
    body('password')
      .isLength({ min: 6 }).withMessage('Password must be at least 6 characters')
      .matches(/\d/).withMessage('Password must contain a number')
  ];
};

const loginValidationRules = () => {
  return [
    body('email')
      .isEmail().withMessage('Please provide a valid email')
      .normalizeEmail(),
    body('password')
      .notEmpty().withMessage('Password is required')
  ];
};

const productValidationRules = () => {
  return [
    body('name')
      .notEmpty().withMessage('Product name is required')
      .isLength({ max: 100 }).withMessage('Product name cannot exceed 100 characters'),
    body('description')
      .notEmpty().withMessage('Product description is required')
      .isLength({ max: 2000 }).withMessage('Description cannot exceed 2000 characters'),
    body('price')
      .isNumeric().withMessage('Price must be a number')
      .isFloat({ min: 0 }).withMessage('Price cannot be negative'),
    body('category')
      .notEmpty().withMessage('Category is required'),
    body('stock')
      .isInt({ min: 0 }).withMessage('Stock must be a positive number')
  ];
};

const cartValidationRules = () => {
  return [
    body('productId')
      .notEmpty().withMessage('Product ID is required')
      .isMongoId().withMessage('Invalid product ID format'),
    body('quantity')
      .optional()
      .isInt({ min: 1 }).withMessage('Quantity must be at least 1')
  ];
};

const orderValidationRules = () => {
  return [
    body('shippingAddress')
      .isObject().withMessage('Shipping address is required'),
    body('shippingAddress.street')
      .notEmpty().withMessage('Street address is required'),
    body('shippingAddress.city')
      .notEmpty().withMessage('City is required'),
    body('shippingAddress.state')
      .notEmpty().withMessage('State is required'),
    body('shippingAddress.zipCode')
      .notEmpty().withMessage('Zip code is required'),
    body('shippingAddress.country')
      .notEmpty().withMessage('Country is required'),
    body('paymentMethod')
      .isIn(['credit_card', 'paypal', 'bank_transfer', 'cash_on_delivery'])
      .withMessage('Invalid payment method')
  ];
};

module.exports = {
  validateRequest,
  userValidationRules,
  loginValidationRules,
  productValidationRules,
  cartValidationRules,
  orderValidationRules
};