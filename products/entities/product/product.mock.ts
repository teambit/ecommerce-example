import { v4 as uuid } from 'uuid';
import { Product } from './product.js';

/**
 * Interface for optional product properties to override in mocks
 */
export interface ProductMockOptions {
  id?: string;
  name?: string;
  description?: string;
  price?: number;
  imageUrl?: string;
  categoryId?: string;
}

/**
 * Creates a mock product with the given options
 */
export function mockProduct(options: ProductMockOptions = {}): Product {
  return Product.from({
    id: options.id || uuid(),
    name: options.name || 'Running Shoes Pro',
    description: options.description || 'Premium running shoes with extra cushioning for maximum comfort during long runs.',
    price: options.price || 129.99,
    imageUrl: options.imageUrl || 'https://example.com/images/running-shoes-pro.jpg',
    categoryId: options.categoryId || 'running-shoes'
  });
}

/**
 * Creates an array of mock products
 */
export function mockProducts(count = 5, options: ProductMockOptions = {}): Product[] {
  const products: Product[] = [];
  
  for (let i = 0; i < count; i+= 1) {
    products.push(mockProduct({
      ...options,
      name: options.name || `Product ${i + 1}`,
      id: options.id || uuid()
    }));
  }
  
  return products;
}