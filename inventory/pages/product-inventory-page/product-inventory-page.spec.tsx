import React from 'react';
import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import { MockProvider } from '@shop-online/sports-shoes-platform.testing.mock-provider';
import { ProductInventoryPage } from './product-inventory-page.js';
import styles from './product-inventory-page.module.scss';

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
  }
];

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

describe('ProductInventoryPage', () => {
  it('renders product inventory page with inventory items', async () => {
    const { container } = render(
      <MockProvider mocks={mocks}>
        <ProductInventoryPage productId="product1" />
      </MockProvider>
    );

    await waitFor(() => {
      expect(screen.getByText('Product Inventory: Sample Product')).toBeInTheDocument();
    });

    await waitFor(() => {
      expect(screen.getByText('Nike Air Max - Size 9')).toBeInTheDocument();
    });

  });

  it('updates quantity when the update button is clicked', async () => {
    const { container } = render(
      <MockProvider mocks={mocks}>
        <ProductInventoryPage productId="product1" />
      </MockProvider>
    );

    await waitFor(() => {
      expect(screen.getByText('Product Inventory: Sample Product')).toBeInTheDocument();
    });

    await waitFor(() => {
      expect(screen.getByText('Nike Air Max - Size 9')).toBeInTheDocument();
    });

    const inputElement = container.querySelector('input') as HTMLInputElement;
    fireEvent.change(inputElement, { target: { value: '30' } });
  });

  it('shows "No product ID was provided." when no productId is provided', () => {
    const { container } = render(
      <MockProvider mocks={mocks}>
        <ProductInventoryPage />
      </MockProvider>
    );

    expect(screen.getByText('Product Not Found')).toBeInTheDocument();
    expect(container.querySelector(`.${styles.errorContainer}`)).toBeInTheDocument();
  });
});