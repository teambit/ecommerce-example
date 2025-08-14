import React from 'react';
import { MockProvider } from '@shop-online/sports-shoes-platform.testing.mock-provider';
import { ShoppingCartPage } from './shopping-cart-page.js';

// Mock cart data with several items
const mockCartData = {
  id: 'cart-123',
  items: [
    {
      id: 'item-1',
      productId: 'product-001',
      quantity: 2,
      price: 129.99,
      name: 'Air Max Running Shoes'
    },
    {
      id: 'item-2',
      productId: 'product-002',
      quantity: 1,
      price: 89.99,
      name: 'Basketball High Tops'
    }
  ],
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
  total: 349.97
};

// Empty cart data for showcasing empty state
const emptyCartData = {
  id: 'cart-empty',
  items: [],
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
  total: 0
};

export const DefaultShoppingCartPage = () => {
  return (
    <MockProvider 
      mocks={[
        {
          request: { query: 'GET_CART' },
          result: { data: { cart: mockCartData } }
        }
      ]}
    >
      <ShoppingCartPage />
    </MockProvider>
  );
};

export const EmptyShoppingCartPage = () => {
  return (
    <MockProvider 
      mocks={[
        {
          request: { query: 'GET_CART' },
          result: { data: { cart: emptyCartData } }
        }
      ]}
    >
      <ShoppingCartPage />
    </MockProvider>
  );
};

export const LoadingShoppingCartPage = () => {
  return (
    <MockProvider 
      mocks={[
        {
          request: { query: 'GET_CART' },
          result: { loading: true }
        }
      ]}
    >
      <ShoppingCartPage />
    </MockProvider>
  );
};

export const ErrorShoppingCartPage = () => {
  return (
    <MockProvider 
      mocks={[
        {
          request: { query: 'GET_CART' },
          error: new Error('Failed to load cart data. Please try again later.')
        }
      ]}
    >
      <ShoppingCartPage />
    </MockProvider>
  );
};