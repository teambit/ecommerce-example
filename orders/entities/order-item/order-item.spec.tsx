import { describe, it, expect } from 'vitest';
import { OrderItem } from './order-item.js';
import { mockOrderItem } from './order-item.mock.js';

describe('OrderItem', () => {
  it('should create an OrderItem from a plain object', () => {
    const plainOrderItem = {
      productId: '123',
      quantity: 2,
      price: 25.00,
    };
    const orderItem = OrderItem.from(plainOrderItem);
    expect(orderItem.productId).toBe(plainOrderItem.productId);
    expect(orderItem.quantity).toBe(plainOrderItem.quantity);
    expect(orderItem.price).toBe(plainOrderItem.price);
  });

  it('should calculate the correct total price', () => {
    const orderItem = mockOrderItem({ quantity: 3, price: 10 });
    expect(orderItem.total).toBe(30);
  });

  it('should serialize an OrderItem to a plain object', () => {
    const orderItem = mockOrderItem({ productId: '456', quantity: 1, price: 50 });
    const plainOrderItem = orderItem.toObject();
    expect(plainOrderItem.productId).toBe(orderItem.productId);
    expect(plainOrderItem.quantity).toBe(orderItem.quantity);
    expect(plainOrderItem.price).toBe(orderItem.price);
  });
});