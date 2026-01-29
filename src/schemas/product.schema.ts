import { z } from 'zod';

export const createProductSchema = z.object({
  body: z.object({
    name: z
      .string({
        required_error: 'Product name is required',
      })
      .min(2, 'Product name must be at least 2 characters')
      .max(100, 'Product name cannot exceed 100 characters')
      .trim(),
    description: z
      .string({
        required_error: 'Description is required',
      })
      .min(10, 'Description must be at least 10 characters')
      .max(1000, 'Description cannot exceed 1000 characters')
      .trim(),
    price: z
      .number({
        required_error: 'Price is required',
        invalid_type_error: 'Price must be a number',
      })
      .min(0, 'Price cannot be negative'),
    category: z
      .string({
        required_error: 'Category is required',
      })
      .min(1, 'Category is required')
      .trim(),
    quantity: z
      .number({
        invalid_type_error: 'Quantity must be a number',
      })
      .int('Quantity must be a whole number')
      .min(0, 'Quantity cannot be negative')
      .default(0),
  }),
});

export const updateProductSchema = z.object({
  body: z.object({
    name: z
      .string()
      .min(2, 'Product name must be at least 2 characters')
      .max(100, 'Product name cannot exceed 100 characters')
      .trim()
      .optional(),
    description: z
      .string()
      .min(10, 'Description must be at least 10 characters')
      .max(1000, 'Description cannot exceed 1000 characters')
      .trim()
      .optional(),
    price: z
      .number({
        invalid_type_error: 'Price must be a number',
      })
      .min(0, 'Price cannot be negative')
      .optional(),
    category: z.string().min(1, 'Category cannot be empty').trim().optional(),
    quantity: z
      .number({
        invalid_type_error: 'Quantity must be a number',
      })
      .int('Quantity must be a whole number')
      .min(0, 'Quantity cannot be negative')
      .optional(),
  }),
});

export const productIdSchema = z.object({
  params: z.object({
    id: z.string().regex(/^[0-9a-fA-F]{24}$/, 'Invalid product ID format'),
  }),
});

export type CreateProductInput = z.infer<typeof createProductSchema>['body'];
export type UpdateProductInput = z.infer<typeof updateProductSchema>['body'];
