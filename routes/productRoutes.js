const express = require('express');
const router = express.Router();
const {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct
} = require('../controllers/productController');

// Route for /products
router.route('/')
  .get(getProducts)       // Fetch the full list
  .post(createProduct);   // Add a new item

// Route for /products/:id
router.route('/:id')
  .get(getProductById)    // Fetch details for one item
  .put(updateProduct)     // Save edits
  .delete(deleteProduct); // Remove item

module.exports = router;