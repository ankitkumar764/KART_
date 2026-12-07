import express from 'express';
import { getProducts, getProductById } from '../controllers/productController.js';

// Mini router: sirf products ki routes yahan
const router = express.Router();

// GET /api/products  ->  getProducts chalao
router.get('/', getProducts);

// GET /api/products/:id  ->  getProductById chalao
// :id ek variable hai, jo bhi URL mein aayega wo req.params.id mein milega
router.get('/:id', getProductById);

export default router;