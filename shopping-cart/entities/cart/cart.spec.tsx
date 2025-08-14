import { describe, it, expect } from 'vitest';
import { CartItem } from '@shop-online/shopping-cart.entities.cart-item';
import { Cart } from './cart.js';
import { mockCart } from './cart.mock.js';

describe('Cart', () => {
  it('should calculate the correct total', () => {
    const cart = mockCart({
      items: [
        new CartItem('1', '101', 2, 10),
        new CartItem('2', '102', 1, 20),
      ],
    });
    expect(cart.total).toBe(40);
  });

  it('should create a Cart instance from a plain object', () => {
    const plainCart = {
      id: '123',
      items: [
        { id: '1', productId: '101', quantity: 2, price: 10 },
        { id: '2', productId: '102', quantity: 1, price: 20 },
      ],
      createdAt: '2024-01-01T00:00:00.000Z',
      updatedAt: '2024-01-01T00:00:00.000Z',
    };
    const cart = Cart.from(plainCart);
    expect(cart.id).toBe(plainCart.id);
    expect(cart.items.length).toBe(plainCart.items.length);
  });

  it('should serialize a Cart instance into a plain object', () => {
    const cart = mockCart({
        id: '123',
        items: [
          new CartItem('1', '101', 2, 10),
          new CartItem('2', '102', 1, 20),
        ],
        createdAt: '2024-01-01T00:00:00.000Z',
        updatedAt: '2024-01-01T00:00:00.000Z',
      });
    const plainCart = cart.toObject();
    expect(plainCart.id).toBe(cart.id);
    expect(plainCart.items.length).toBe(cart.items.length);
  });
});