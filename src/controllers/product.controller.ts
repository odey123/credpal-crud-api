import { Response } from 'express';
import Product from '../models/product.model';
import { AuthRequest } from '../types';
import { sendResponse, sendError } from '../utils/response';
import { CreateProductInput, UpdateProductInput } from '../schemas/product.schema';

// Create a new product
export const createProduct = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const { name, description, price, category, quantity } =
      req.body as CreateProductInput;

    const product = await Product.create({
      name,
      description,
      price,
      category,
      quantity,
      createdBy: req.user?.id,
    });

    sendResponse(res, 201, true, 'Product created successfully', { product });
  } catch (error) {
    console.error('Create product error:', error);
    sendError(res, 500, 'Error creating product');
  }
};

// Get all products
export const getAllProducts = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const skip = (page - 1) * limit;

    const [products, total] = await Promise.all([
      Product.find()
        .populate('createdBy', 'name email')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit),
      Product.countDocuments(),
    ]);

    sendResponse(res, 200, true, 'Products retrieved successfully', {
      products,
      pagination: {
        currentPage: page,
        totalPages: Math.ceil(total / limit),
        totalItems: total,
        itemsPerPage: limit,
      },
    });
  } catch (error) {
    console.error('Get all products error:', error);
    sendError(res, 500, 'Error retrieving products');
  }
};

// Get a single product by ID
export const getProductById = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const { id } = req.params;

    const product = await Product.findById(id).populate('createdBy', 'name email');

    if (!product) {
      sendError(res, 404, 'Product not found');
      return;
    }

    sendResponse(res, 200, true, 'Product retrieved successfully', { product });
  } catch (error) {
    console.error('Get product by ID error:', error);
    sendError(res, 500, 'Error retrieving product');
  }
};

// Update a product
export const updateProduct = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const { id } = req.params;
    const updates = req.body as UpdateProductInput;

    const product = await Product.findById(id);

    if (!product) {
      sendError(res, 404, 'Product not found');
      return;
    }

    // Check if the user owns the product
    if (product.createdBy.toString() !== req.user?.id) {
      sendError(res, 403, 'You are not authorized to update this product');
      return;
    }

    const updatedProduct = await Product.findByIdAndUpdate(
      id,
      { $set: updates },
      { new: true, runValidators: true }
    ).populate('createdBy', 'name email');

    sendResponse(res, 200, true, 'Product updated successfully', {
      product: updatedProduct,
    });
  } catch (error) {
    console.error('Update product error:', error);
    sendError(res, 500, 'Error updating product');
  }
};

// Delete a product
export const deleteProduct = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const { id } = req.params;

    const product = await Product.findById(id);

    if (!product) {
      sendError(res, 404, 'Product not found');
      return;
    }

    // Check if the user owns the product
    if (product.createdBy.toString() !== req.user?.id) {
      sendError(res, 403, 'You are not authorized to delete this product');
      return;
    }

    await Product.findByIdAndDelete(id);

    sendResponse(res, 200, true, 'Product deleted successfully');
  } catch (error) {
    console.error('Delete product error:', error);
    sendError(res, 500, 'Error deleting product');
  }
};
