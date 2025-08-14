import React from 'react';
import { OrderManagement } from './order-management.js';
import { MockProvider, MockProviderProps } from '@shop-online/sports-shoes-platform.testing.mock-provider';

const withMockProvider = (children: React.ReactNode, props: Omit<MockProviderProps, 'children'>) => (
  <MockProvider {...props}>
    {children}
  </MockProvider>
);

export const BasicOrderManagement = () => {
  return withMockProvider(<OrderManagement />, {
    auth: {
      isAuthenticated: true,
      isAdmin: true,
      user: { id: 'admin1', name: 'Admin User', email: 'admin@example.com' }
    },
    orders: {
      orders: [
        {
          id: 'ORD12345',
          status: 'processing',
          userId: 'user123',
          customerName: 'John Doe',
          total: 259.99,
          items: 3,
          createdAt: '2023-06-15T10:30:00Z'
        },
        {
          id: 'ORD12346',
          status: 'delivered',
          userId: 'user456',
          customerName: 'Jane Smith',
          total: 189.99,
          items: 2,
          createdAt: '2023-06-12T14:45:00Z'
        },
        {
          id: 'ORD12347',
          status: 'pending',
          userId: 'user789',
          customerName: 'Mike Johnson',
          total: 349.50,
          items: 4,
          createdAt: '2023-06-17T09:15:00Z'
        }
      ],
      loading: false,
      error: null
    }
  });
};

export const WithInitialFilters = () => {
  return withMockProvider(<OrderManagement
    initialFilters={{
      status: 'pending',
      startDate: '2023-06-01',
      endDate: '2023-06-30',
      userId: ''
    }}
  />, {
    auth: {
      isAuthenticated: true,
      isAdmin: true,
      user: { id: 'admin1', name: 'Admin User', email: 'admin@example.com' }
    },
    orders: {
      orders: [
        {
          id: 'ORD12345',
          status: 'pending',
          userId: 'user123',
          customerName: 'John Doe',
          total: 259.99,
          items: 3,
          createdAt: '2023-06-15T10:30:00Z'
        },
        {
          id: 'ORD12346',
          status: 'pending',
          userId: 'user456',
          customerName: 'Jane Smith',
          total: 189.99,
          items: 2,
          createdAt: '2023-06-12T14:45:00Z'
        }
      ],
      loading: false,
      error: null
    }
  });
};

export const LoadingState = () => {
  return withMockProvider(<OrderManagement />, {
    auth: {
      isAuthenticated: true,
      isAdmin: true,
      user: { id: 'admin1', name: 'Admin User', email: 'admin@example.com' }
    },
    orders: {
      orders: [],
      loading: true,
      error: null
    }
  });
};

export const ErrorState = () => {
  return withMockProvider(<OrderManagement />, {
    auth: {
      isAuthenticated: true,
      isAdmin: true,
      user: { id: 'admin1', name: 'Admin User', email: 'admin@example.com' }
    },
    orders: {
      orders: [],
      loading: false,
      error: 'Failed to fetch orders. Server error.'
    }
  });
};

export const Unauthorized = () => {
  return withMockProvider(<OrderManagement />, {
    auth: {
      isAuthenticated: false,
      isAdmin: false,
      user: null
    }
  });
};