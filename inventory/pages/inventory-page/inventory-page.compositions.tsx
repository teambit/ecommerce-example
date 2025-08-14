import React from 'react';
import { MockProvider } from '@shop-online/sports-shoes-platform.testing.mock-provider';
import { InventoryPage } from './inventory-page.js';

// Mock data for inventory items
const mockInventoryItems = [
  { id: '1', name: 'Nike Air Max', sku: 'NKE-AM-001', stockLevel: 25, reorderLevel: 10, price: 129.99, category: 'Running', supplier: 'Nike Inc' },
  { id: '2', name: 'Adidas Ultraboost', sku: 'ADS-UB-002', stockLevel: 8, reorderLevel: 10, price: 149.99, category: 'Running', supplier: 'Adidas Group' },
  { id: '3', name: 'New Balance 574', sku: 'NB-574-003', stockLevel: 18, reorderLevel: 15, price: 89.99, category: 'Casual', supplier: 'New Balance Athletics' },
  { id: '4', name: 'Puma RS-X', sku: 'PMA-RSX-004', stockLevel: 3, reorderLevel: 8, price: 110.00, category: 'Lifestyle', supplier: 'Puma SE' },
  { id: '5', name: 'Jordan Air 1', sku: 'JRD-A1-005', stockLevel: 12, reorderLevel: 15, price: 180.00, category: 'Basketball', supplier: 'Nike Inc' },
];

// Mocks for the GraphQL queries
const mocks = [
  {
    request: {
      query: 'GET_INVENTORY_ITEMS',
      variables: { limit: 50, offset: 0, sort: 'name', order: 'asc' },
    },
    result: {
      data: {
        inventoryItems: mockInventoryItems,
      },
    },
  },
];

export const BasicInventoryPage = () => {
  return (
    <MockProvider mocks={mocks}>
      <InventoryPage />
    </MockProvider>
  );
};

export const LoadingInventoryPage = () => {
  // Mock that returns loading state
  const loadingMocks = [
    {
      request: {
        query: 'GET_INVENTORY_ITEMS',
        variables: { limit: 50, offset: 0, sort: 'name', order: 'asc' },
      },
      result: () => {
        return new Promise((resolve) => {
          // Never resolve to keep it in loading state
          setTimeout(() => {}, 10000);
        });
      },
    },
  ];

  return (
    <MockProvider mocks={loadingMocks}>
      <InventoryPage />
    </MockProvider>
  );
};

export const ErrorInventoryPage = () => {
  // Mock that returns an error
  const errorMocks = [
    {
      request: {
        query: 'GET_INVENTORY_ITEMS',
        variables: { limit: 50, offset: 0, sort: 'name', order: 'asc' },
      },
      error: new Error('Failed to fetch inventory items'),
    },
  ];

  return (
    <MockProvider mocks={errorMocks}>
      <InventoryPage />
    </MockProvider>
  );
};

export const EmptyInventoryPage = () => {
  // Mock that returns empty inventory
  const emptyMocks = [
    {
      request: {
        query: 'GET_INVENTORY_ITEMS',
        variables: { limit: 50, offset: 0, sort: 'name', order: 'asc' },
      },
      result: {
        data: {
          inventoryItems: [],
        },
      },
    },
  ];

  return (
    <MockProvider mocks={emptyMocks}>
      <InventoryPage />
    </MockProvider>
  );
};