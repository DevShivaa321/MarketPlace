const express = require('express');
const router = express.Router();
const { 
  createProduct, 
  getAllProducts, 
  getProduct,
  deleteProduct 
} = require('../controllers/productController');
const { protect } = require('../middleware/auth');
const { upload } = require('../config/cloudinary');

router.post('/', protect, upload.array('images', 5), createProduct);
router.get('/', getAllProducts);
router.get('/:id', getProduct);
router.delete('/:id', protect, deleteProduct);

module.exports = router;