import React from 'react';
import { MemoryRouter } from 'react-router-dom';
import { OrderHistoryPage } from './order-history-page.js';
import { MockProvider } from '@shop-online/sports-shoes-platform.testing.mock-provider';
import { UseOrdersMock } from '@shop-online/orders.hooks.use-orders';

// Basic composition showing the order history page with orders
export const BasicOrderHistoryPage = () => {
  return (
    <MemoryRouter>
      <MockProvider mocks={[
        UseOrdersMock({
          data: [
            {
              id: '1001',
              date: '2023-10-25',
              status: 'delivered',
              total: 159.99,
              items: [
                { id: '1', name: 'Runner Pro 5', price: 129.99, quantity: 1 },
                { id: '2', name: 'Sports Socks Pack', price: 14.99, quantity: 2 }
              ]
            },
            {
              id: '1002',
              date: '2023-11-12',
              status: 'shipped',
              total: 289.98,
              items: [
                { id: '3', name: 'Basketball Elite', price: 189.99, quantity: 1 },
                { id: '4', name: 'Compression Shorts', price: 49.99, quantity: 2 }
              ]
            },
          ],
          totalCount: 2,
          loading: false,
          error: null,
        })
      ]}>
        <OrderHistoryPage />
      </MockProvider>
    </MemoryRouter>
  );
};

// Composition showing the loading state
export const LoadingOrderHistoryPage = () => {
  return (
    <MemoryRouter>
      <MockProvider mocks={[
        UseOrdersMock({
          data: [],
          totalCount: 0,
          loading: true,
          error: null
        })
      ]}>
        <OrderHistoryPage />
      </MockProvider>
    </MemoryRouter>
  );
};

// Composition showing the empty state
export const EmptyOrderHistoryPage = () => {
  return (
    <MemoryRouter>
      <MockProvider mocks={[
        UseOrdersMock({
          data: [],
          totalCount: 0,
          loading: false,
          error: null
        })
      ]}>
        <OrderHistoryPage />
      </MockProvider>
    </MemoryRouter>
  );
};

// Composition showing the error state
export const ErrorOrderHistoryPage = () => {
  return (
    <MemoryRouter>
      <MockProvider mocks={[
        UseOrdersMock({
          data: [],
          totalCount: 0,
          loading: false,
          error: new Error('Failed to fetch orders')
        })
      ]}>
        <OrderHistoryPage />
      </MockProvider>
    </MemoryRouter>
  );
};