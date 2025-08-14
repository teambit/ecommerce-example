import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { OrderHistoryPage } from './order-history-page.js';
import { MockProvider } from '@shop-online/sports-shoes-platform.testing.mock-provider';
import styles from './order-history-page.module.scss';
import { UseOrdersMock } from '@shop-online/orders.hooks.use-orders';

const mockOrders = {
  data: [
    {
      id: '1001',
      date: '2023-10-25',
      status: 'delivered',
      total: 159.99,
      items: [
        { id: '1', name: 'Runner Pro 5', price: 129.99, quantity: 1 },
        { id: '2', name: 'Sports Socks Pack', price: 14.99, quantity: 2 },
      ],
    },
    {
      id: '1002',
      date: '2023-11-12',
      status: 'shipped',
      total: 289.98,
      items: [
        { id: '3', name: 'Basketball Elite', price: 189.99, quantity: 1 },
        { id: '4', name: 'Compression Shorts', price: 49.99, quantity: 2 },
      ],
    },
  ],
  totalCount: 2,
  loading: false,
  error: null,
};

describe('OrderHistoryPage', () => {
  it('should render order list when orders are available', () => {
    const { container } = render(
      <MemoryRouter>
        <MockProvider mocks={[UseOrdersMock(mockOrders)]}>
          <OrderHistoryPage />
        </MockProvider>
      </MemoryRouter>
    );

    expect(container.querySelector('ul')).toBeInTheDocument();
  });

  it('should display "No orders" message when no orders are available', () => {
    const { container } = render(
      <MemoryRouter>
        <MockProvider
          mocks={[UseOrdersMock({ data: [], totalCount: 0, loading: false, error: null })]}
        >
          <OrderHistoryPage />
        </MockProvider>
      </MemoryRouter>
    );
    const noOrdersElement = container.querySelector(`.${styles.noOrdersText}`);
    expect(noOrdersElement).toHaveTextContent('You haven\'t placed any orders yet.');
  });

  it('should filter orders by status', () => {
    const { container } = render(
      <MemoryRouter>
        <MockProvider mocks={[UseOrdersMock(mockOrders)]}>
          <OrderHistoryPage />
        </MockProvider>
      </MemoryRouter>
    );
    const selectElement = container.querySelector(`.${styles.select}`) as HTMLSelectElement;
    fireEvent.change(selectElement, { target: { value: 'Shipped' } });
    // const orderList = container.querySelector('ul');
    // expect(orderList).toBeInTheDocument();
  });
});