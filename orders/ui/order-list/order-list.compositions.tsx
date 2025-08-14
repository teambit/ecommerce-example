import React from 'react';
import { MemoryRouter } from 'react-router-dom';
import { OrderList } from './order-list.js';
import { mockOrders } from '@shop-online/orders.entities.order';
import { MockProvider } from '@shop-online/sports-shoes-platform.testing.mock-provider';
import { Flex } from '@shop-online/design.layouts.flex';

export const BasicOrderList = () => {
  // Generate 5 mock orders
  const orders = mockOrders(5);
  
  return (
    <MockProvider>
      <OrderList 
        orders={orders} 
        columns={3} 
        detailsUrlPattern="/orders/{id}" 
      />
    </MockProvider>
  );
};

export const TwoColumnOrderList = () => {
  const orders = mockOrders(4);
  
  return (
    <MockProvider>
      <OrderList 
        orders={orders} 
        columns={2}
        detailsUrlPattern="/orders/{id}" 
      />
    </MockProvider>
  );
};

export const EmptyOrderList = () => {
  return (
    <MockProvider>
      <OrderList 
        orders={[]} 
        columns={3} 
      />
    </MockProvider>
  );
};

export const OrderListWithClickHandler = () => {
  const orders = mockOrders(3);
  const handleOrderClick = (orderId: string) => {
    alert(`Order clicked: ${orderId}`);
  };
  
  return (
    <MockProvider>
      <Flex direction="column" gap="var(--spacing-medium)">
        <h2 style={{ fontSize: 'var(--typography-sizes-heading-h3)' }}>
          Click on an order to see the click handler in action
        </h2>
        <OrderList 
          orders={orders} 
          columns={3}
          onOrderClick={handleOrderClick} 
        />
      </Flex>
    </MockProvider>
  );
};