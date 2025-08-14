import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { OrderManagement } from './order-management.js';
import { MockProvider } from '@shop-online/sports-shoes-platform.testing.mock-provider';
import styles from './order-management.module.scss';
import { useAuth } from '@shop-online/sports-shoes-platform.hooks.use-auth';

const mockOrders = [
  {
    id: 'ORD123',
    status: 'pending',
    userId: 'user1',
    customerName: 'Test User',
    total: 100,
    items: 1,
    createdAt: '2023-01-01T00:00:00.000Z',
  },
];

vi.mock('@shop-online/sports-shoes-platform.hooks.use-auth', () => ({
  useAuth: vi.fn(),
}));

describe('OrderManagement', () => {
  it('should render the unauthorized message when not authenticated', () => {
    (useAuth as vi.Mock).mockReturnValue({
      isAuthenticated: false,
      isAdmin: false,
      user: null,
    });
    const { container } = render(
      <MockProvider
        auth={{
          isAuthenticated: false,
          isAdmin: false,
          user: null,
        }}
      >
        <OrderManagement />
      </MockProvider>
    );
    expect(container.querySelector(`.${styles.unauthorized}`)).toBeInTheDocument();
  });

  it('should render the access denied message when not an admin', () => {
    (useAuth as vi.Mock).mockReturnValue({
      isAuthenticated: true,
      isAdmin: false,
      user: { id: 'user1', name: 'Test User', email: 'test@example.com' },
    });

    const { container } = render(
      <MockProvider
        auth={{
          isAuthenticated: true,
          isAdmin: false,
          user: { id: 'user1', name: 'Test User', email: 'test@example.com' },
        }}
      >
        <OrderManagement />
      </MockProvider>
    );
    expect(container.querySelector(`.${styles.unauthorized}`)).toBeInTheDocument();
  });

  it('should render the order list when authenticated and admin', () => {
    (useAuth as vi.Mock).mockReturnValue({
      isAuthenticated: true,
      isAdmin: true,
      user: { id: 'admin1', name: 'Admin User', email: 'admin@example.com' },
    });
    (useOrders as vi.Mock).mockReturnValue({
      orders: mockOrders,
      loading: false,
      error: null,
      refetch: vi.fn(),
    });

    const { container } = render(
      <MockProvider
        auth={{
          isAuthenticated: true,
          isAdmin: true,
          user: { id: 'admin1', name: 'Admin User', email: 'admin@example.com' },
        }}
        orders={{
          orders: mockOrders,
          loading: false,
          error: null,
        }}
      >
        <OrderManagement />
      </MockProvider>
    );
    expect(container.querySelector(`.${styles.orderListContainer}`)).toBeInTheDocument();
  });
});