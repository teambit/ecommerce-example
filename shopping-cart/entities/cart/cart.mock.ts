import { v4 as uuidv4 } from 'uuid';
import { CartItem, mockCartItems } from '@shop-online/shopping-cart.entities.cart-item';
import { Cart } from './cart.js';

/**
 * Represents a partial cart for creating mock data with overrides
 */
export type PartialCart = {
  id?: string;
  items?: CartItem[];
  createdAt?: string;
  updatedAt?: string;
};

/**
 * Create a mock cart with optional overrides
 */
export function mockCart(override: PartialCart = {}): Cart {
  const now = new Date().toISOString();
  
  return new Cart(
    override.id ?? uuidv4(),
    override.items ?? mockCartItems(3),
    override.createdAt ?? now,
    override.updatedAt ?? now
  );
}

/**
 * Create an array of mock carts
 */
export function mockCarts(count = 1, override: PartialCart = {}): Cart[] {
  return Array.from({ length: count }, () => mockCart(override));
}