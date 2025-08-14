import React from 'react';
import { MockProvider } from '@shop-online/sports-shoes-platform.testing.mock-provider';
import { Product } from '@shop-online/products.entities.product';
import { ProductInventoryPage } from './product-inventory-page.js';

// Sample inventory items for mocking
const mockInventoryItems = [
  {
    id: 'inv-1',
    productId: 'product1',
    name: 'Nike Air Max - Size 9',
    description: 'Men\'s running shoes, black/white',
    stockLevel: 25,
    reorderLevel: 10,
    location: 'Warehouse A',
    sku: 'NKE-AM-9-BW',
    supplierId: 'supplier-123'
  },
  {
    id: 'inv-2',
    productId: 'product1',
    name: 'Nike Air Max - Size 10',
    description: 'Men\'s running shoes, black/white',
    stockLevel: 15,
    reorderLevel: 10,
    location: 'Warehouse A',
    sku: 'NKE-AM-10-BW',
    supplierId: 'supplier-123'
  },
  {
    id: 'inv-3',
    productId: 'product1',
    name: 'Nike Air Max - Size 11',
    description: 'Men\'s running shoes, black/white',
    stockLevel: 8,
    reorderLevel: 10,
    location: 'Warehouse B',
    sku: 'NKE-AM-11-BW',
    supplierId: 'supplier-123'
  }
];

// GraphQL mocks for the Apollo provider
const mocks = [
  {
    request: {
      query: 'GET_INVENTORY_ITEMS',
      variables: { filter: 'productId=product1', limit: 100 }
    },
    result: {
      data: {
        inventoryItems: mockInventoryItems
      }
    }
  },
  {
    request: {
      query: 'ADJUST_STOCK_LEVEL',
      variables: { id: 'inv-1', quantity: 5 }
    },
    result: {
      data: {
        adjustStockLevel: {
          ...mockInventoryItems[0],
          stockLevel: mockInventoryItems[0].stockLevel + 5
        }
      }
    }
  }
];

export const BasicProductInventoryPage = () => {
  return (
    <MockProvider mocks={mocks}>
      <ProductInventoryPage productId="product1" />
    </MockProvider>
  );
};

export const WithLowStockItems = () => {
  const lowStockMocks = [
    {
      request: {
        query: 'GET_INVENTORY_ITEMS',
        variables: { filter: 'productId=product2', limit: 100 }
      },
      result: {
        data: {
          inventoryItems: [
            {
              id: 'inv-4',
              productId: 'product2',
              name: 'Adidas Ultraboost - Size 8',
              description: 'Women\'s running shoes, pink',
              stockLevel: 4,
              reorderLevel: 10,
              location: 'Warehouse C',
              sku: 'ADS-UB-8-PNK',
              supplierId: 'supplier-456'
            },
            {
              id: 'inv-5',
              productId: 'product2',
              name: 'Adidas Ultraboost - Size 9',
              description: 'Women\'s running shoes, pink',
              stockLevel: 2,
              reorderLevel: 10,
              location: 'Warehouse C',
              sku: 'ADS-UB-9-PNK',
              supplierId: 'supplier-456'
            }
          ]
        }
      }
    }
  ];

  return (
    <MockProvider mocks={lowStockMocks}>
      <ProductInventoryPage productId="product2" />
    </MockProvider>
  );
};

export const EmptyInventory = () => {
  const emptyMocks = [
    {
      request: {
        query: 'GET_INVENTORY_ITEMS',
        variables: { filter: 'productId=product3', limit: 100 }
      },
      result: {
        data: {
          inventoryItems: []
        }
      }
    }
  ];

  return (
    <MockProvider mocks={emptyMocks}>
      <ProductInventoryPage productId="product3" />
    </MockProvider>
  );
};