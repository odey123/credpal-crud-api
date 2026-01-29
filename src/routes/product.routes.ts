import { Router } from 'express';
import {
  createProduct,
  getAllProducts,
  getProductById,
  updateProduct,
  deleteProduct,
} from '../controllers/product.controller';
import { authenticate } from '../middleware/auth.middleware';
import { validate } from '../middleware/validate.middleware';
import {
  createProductSchema,
  updateProductSchema,
  productIdSchema,
} from '../schemas/product.schema';

const router = Router();

// All product routes require authentication
router.use(authenticate);

// POST /api/products - Create a new product
router.post('/', validate(createProductSchema), createProduct);

// GET /api/products - Get all products
router.get('/', getAllProducts);

// GET /api/products/:id - Get a single product by ID
router.get('/:id', validate(productIdSchema), getProductById);

// PUT /api/products/:id - Update a product
router.put('/:id', validate(productIdSchema.merge(updateProductSchema)), updateProduct);

// DELETE /api/products/:id - Delete a product
router.delete('/:id', validate(productIdSchema), deleteProduct);

export default router;
