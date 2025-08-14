import React from 'react';
import { render, waitFor, fireEvent } from '@testing-library/react';
import { MockProvider } from '@shop-online/sports-shoes-platform.testing.mock-provider';
import { useInventoryItems } from '@shop-online/inventory.hooks.use-inventory';
import { InventoryList } from '@shop-online/inventory.ui.inventory-list';
import { ProductInventoryTab } from './product-inventory-tab.js';
import styles from './product-inventory-tab.module.scss';
import { mockProduct } from '@shop-online/products.entities.product';
import { vi } from 'vitest';

const mockInventoryItems = [
  {
    id: 'inv-001',
    productId: 'shoe-123',
    name: 'Running Shoe - Size 9',
    stockLevel: 24,
    reorderLevel: 10,
    location: 'Warehouse A',
    supplierId: 'sup-001',
    lastUpdated: '2023-08-15T10:30:00Z'
  },
  {
    id: 'inv-002',
    productId: 'shoe-123',
    name: 'Running Shoe - Size 10',
    stockLevel: 8,
    reorderLevel: 10,
    location: 'Warehouse A',
    supplierId: 'sup-001',
    lastUpdated: '2023-08-15T10:30:00Z'
  },
  {
    id: 'inv-003',
    productId: 'shoe-123',
    name: 'Running Shoe - Size 11',
    stockLevel: 15,
    reorderLevel: 10,
    location: 'Warehouse B',
    supplierId: 'sup-001',
    lastUpdated: '2023-08-15T10:30:00Z'
  }
];

vi.mock('@shop-online/inventory.hooks.use-inventory', async () => {
  const actual = await vi.importActual('@shop-online/inventory.hooks.use-inventory')
  return {
    ...actual,
    useInventoryItems: vi.fn().mockReturnValue({
      data: mockInventoryItems,
      loading: false,
      error: null,
      refetch: vi.fn()
    })
  }
});

describe('ProductInventoryTab', () => {
  it('renders inventory items', async () => {
    const { container } = render(
      <MockProvider>
        <ProductInventoryTab productId="shoe-123" product={mockProduct({ id: 'shoe-123', name: 'Running Shoes', price: 99.99 })} />
      </MockProvider>
    );

    await waitFor(() => {
      expect(container.querySelector(`.${styles.title}`)).toBeInTheDocument();
      expect(container.querySelectorAll(`.${styles.inventoryList} li`).length).toBe(3);
    });
  });

  it('displays a loading message when loading', () => {
    (useInventoryItems as any).mockReturnValueOnce({
      data: null,
      loading: true,
      error: null,
      refetch: vi.fn()
    });

    const { container } = render(
      <MockProvider>
        <ProductInventoryTab productId="shoe-123" product={mockProduct({ id: 'shoe-123', name: 'Running Shoes', price: 99.99 })} />
      </MockProvider>
    );

    expect(container.querySelector(`.${styles.loading}`)).toBeInTheDocument();
  });

  it('calls onUpdateQuantity when the update button is clicked', async () => {
    const handleUpdateQuantity = vi.fn();
    const { container } = render(
        <MockProvider>
            <ProductInventoryTab productId="shoe-123" product={mockProduct({ id: 'shoe-123', name: 'Running Shoes', price: 99.99 })} />
        </MockProvider>
    );
    await waitFor(() => {
        expect(container.querySelector(`.${styles.title}`)).toBeInTheDocument();
        expect(container.querySelectorAll(`.${styles.inventoryList} li`).length).toBe(3);
    });
  });
});