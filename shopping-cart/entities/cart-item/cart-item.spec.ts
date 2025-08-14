import { describe, it, expect } from 'vitest';
import { CartItem } from './cart-item.js';
import { mockCartItem } from './cart-item.mock.js';

describe('CartItem', () => {
  it('should create a CartItem instance from a plain object', () => {
    const plainCartItem = {
      id: '123',
      productId: '456',
      quantity: 2,
      price: 25.0
    };
    const cartItem = CartItem.from(plainCartItem);
    expect(cartItem.id).toBe('123');
    expect(cartItem.productId).toBe('456');
    expect(cartItem.quantity).toBe(2);
    expect(cartItem.price).toBe(25.0);
  });

  it('should calculate the total price correctly', () => {
    const cartItem = mockCartItem({ quantity: 3, price: 10.0 });
    expect(cartItem.total).toBe(30.0);
  });

  it('should serialize a CartItem instance into a plain object', () => {
    const cartItem = mockCartItem({ id: '789', productId: 'abc', quantity: 1, price: 50.0 });
    const plainObject = cartItem.toObject();
    expect(plainObject.id).toBe('789');
    expect(plainObject.productId).toBe('abc');
    expect(plainObject.quantity).toBe(1);
    expect(plainObject.price).toBe(50.0);
  });
});