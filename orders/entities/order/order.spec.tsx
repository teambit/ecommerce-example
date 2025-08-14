import { describe, it, expect } from 'vitest';
import { Order } from './order.js';
import { mockOrder } from './order.mock.js';
import { OrderStatus } from './order-status-type.js';

describe('Order', () => {
  it('has an Order.from() method', () => {
    expect(Order.from).toBeTruthy();
  });

  it('should calculate the correct item count', () => {
    const order = mockOrder();
    expect(order.itemCount).toBeGreaterThan(0);
  });

  it('should determine if the order is finalized correctly', () => {
    const order = mockOrder({ status: OrderStatus.DELIVERED });
    expect(order.isFinalized).toBe(true);
  });
});