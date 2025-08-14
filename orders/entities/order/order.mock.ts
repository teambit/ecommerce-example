import { Order } from "./order.js";
import { OrderStatus } from "./order-status-type.js";
import { v4 as uuidv4 } from 'uuid';
import { mockOrderItems } from "@shop-online/orders.entities.order-item";
import { mockUser } from "@shop-online/sports-shoes-platform.entities.user";
import { PlainOrderType } from "./plain-order-type.js";

/**
 * Options for creating a mock order
 */
export type OrderMockOptions = Partial<PlainOrderType>;

/**
 * Create a mock order with optional overrides
 */
export function mockOrder(options: OrderMockOptions = {}): Order {
  const user = mockUser();
  const items = mockOrderItems(3);
  const total = items.reduce((sum, item) => sum + item.total, 0);
  const now = new Date().toISOString();
  
  return Order.from({
    id: uuidv4(),
    userId: user.id,
    orderDate: now,
    shippingAddress: {
      street: '123 Main St',
      city: 'Anytown',
      state: 'CA',
      zip: '90210',
      country: 'USA'
    },
    billingAddress: {
      street: '123 Main St',
      city: 'Anytown',
      state: 'CA',
      zip: '90210',
      country: 'USA'
    },
    total,
    status: OrderStatus.PENDING,
    items: items.map(item => item.toObject()),
    createdAt: now,
    updatedAt: now,
    ...options
  });
}

/**
 * Create an array of mock orders
 */
export function mockOrders(count: number = 5, options: OrderMockOptions = {}): Order[] {
  return Array.from({ length: count }, () => mockOrder(options));
}