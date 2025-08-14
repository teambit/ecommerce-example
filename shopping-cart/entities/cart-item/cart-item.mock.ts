import { v4 as uuid } from 'uuid';
import { CartItem } from './cart-item.js';
import { PlainCartItem } from './cart-item-type.js';

type PartialCartItem = Partial<PlainCartItem>;

/**
 * Create a mock cart item with optional overrides
 */
export function mockCartItem(override?: PartialCartItem): CartItem {
  const defaultCartItem: PlainCartItem = {
    id: uuid(),
    productId: uuid(),
    quantity: 1,
    price: 99.99
  };
  
  return CartItem.from({
    ...defaultCartItem,
    ...override
  });
}

/**
 * Create an array of mock cart items
 */
export function mockCartItems(count = 3, override?: PartialCartItem): CartItem[] {
  return Array.from({ length: count }, () => mockCartItem(override));
}