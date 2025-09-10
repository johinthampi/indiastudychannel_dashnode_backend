const express = require('express');
const {
   addToCart,
   getProducts,
   getProductById,
   placeOrder,
   updatePayment
} = require('../../controller/user-api/product.controller');

const router = express.Router();

// Get all products
router.get('/', getProducts);

// Get single product by slug
router.get('/:slug', getProductById);

// Add to cart
router.post('/:slug/cart', addToCart);

// Update payment
router.put('/:slug/payment', updatePayment);

// Place order
router.post('/:slug/order', placeOrder);

module.exports = router;
