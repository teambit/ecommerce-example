import { OrderItem } from './order-item.js';
import { mockProduct } from '@shop-online/products.entities.product';
import { v4 as uuidv4 } from 'uuid';

export type OrderItemMockOptions = {
  productId?: string;
  quantity?: number;
  price?: number;
};

/**
 * Creates a mock order item with the given options
 */
export function mockOrderItem(options: OrderItemMockOptions = {}): OrderItem {
  const mockProductData = mockProduct();
  
  return OrderItem.from({
    productId: options.productId || mockProductData.id,
    quantity: options.quantity !== undefined ? options.quantity : Math.floor(Math.random() * 5) + 1,
    price: options.price !== undefined ? options.price : mockProductData.price
  });
}

/**
 * Creates an array of mock order items
 */
export function mockOrderItems(count: number = 3, options: OrderItemMockOptions = {}): OrderItem[] {
  return Array.from({ length: count }, () => mockOrderItem(options));
}