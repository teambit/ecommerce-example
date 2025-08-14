import React from 'react';
import { MemoryRouter } from 'react-router-dom';
import { MockProvider } from '@shop-online/sports-shoes-platform.testing.mock-provider';
import { OrderCard } from './order-card.js';
import { mockOrder, OrderStatus, type Order } from '@shop-online/orders.entities.order';

export const BasicOrderCard = () => {
  const order: Order = mockOrder({
    status: OrderStatus.CONFIRMED,
    total: 149.99,
    itemCount: 2
  });

  return (
    <MemoryRouter>
      <OrderCard order={order} />
    </MemoryRouter>
  );
};

export const PendingOrderCard = () => {
  const order: Order = mockOrder({
    status: OrderStatus.PENDING,
    total: 89.50,
    itemCount: 1
  });

  return (
    <MemoryRouter>
      <OrderCard order={order} />
    </MemoryRouter>
  );
};

export const DeliveredOrderCard = () => {
  const order: Order = mockOrder({
    status: OrderStatus.DELIVERED,
    total: 234.75,
    itemCount: 3
  });

  return (
    <MemoryRouter>
      <OrderCard 
        order={order} 
        onViewDetails={(orderId) => console.log(`Viewing details for order: ${orderId}`)}
      />
    </MemoryRouter>
  );
};

export const WithMockProvider = () => {
  const orders: Order[] = [
    mockOrder({ status: OrderStatus.PROCESSING, total: 175.25, itemCount: 2 }),
    mockOrder({ status: OrderStatus.SHIPPED, total: 324.99, itemCount: 4 }),
    mockOrder({ status: OrderStatus.CANCELLED, total: 54.99, itemCount: 1 })
  ];

  return (
    <MockProvider>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', maxWidth: '500px' }}>
        {orders.map(order => (
          <OrderCard 
            key={order.id} 
            order={order}
            detailsUrlPattern="/my-account/orders/{id}"
          />
        ))}
      </div>
    </MockProvider>
  );
};