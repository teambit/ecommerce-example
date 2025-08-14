import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { MockProvider } from '@shop-online/sports-shoes-platform.testing.mock-provider';
import { useInventoryItems } from '@shop-online/inventory.hooks.use-inventory';
import { InventoryPage } from './inventory-page.js';
import styles from './inventory-page.module.scss';
import { vi } from 'vitest';

// Mock the useInventoryItems hook
vi.mock('@shop-online/inventory.hooks.use-inventory', () => ({
  useInventoryItems: vi.fn(),
}));

describe('InventoryPage', () => {
  const mockInventoryItems = [
    { id: '1', name: 'Nike Air Max', sku: 'NKE-AM-001', stockLevel: 25, reorderLevel: 10, price: 129.99, category: 'Running', supplier: 'Nike Inc' },
    { id: '2', name: 'Adidas Ultraboost', sku: 'ADS-UB-002', stockLevel: 8, reorderLevel: 10, price: 149.99, category: 'Running', supplier: 'Adidas Group' },
  ];

  it('renders loading state', () => {
    (useInventoryItems as any).mockReturnValue({
      data: null,
      loading: true,
      error: null,
      refetch: vi.fn(),
    });

    const { container } = render(
      <MockProvider>
        <InventoryPage />
      </MockProvider>
    );

    expect(container.querySelector(`.${styles.loadingIndicator}`)).toBeInTheDocument();
  });

  it('renders error state', () => {
    (useInventoryItems as any).mockReturnValue({
      data: null,
      loading: false,
      error: new Error('Failed to fetch'),
      refetch: vi.fn(),
    });

    const { container } = render(
      <MockProvider>
        <InventoryPage />
      </MockProvider>
    );

    expect(container.querySelector(`.${styles.errorMessage}`)).toBeInTheDocument();
  });

  it('renders inventory list', () => {
    (useInventoryItems as any).mockReturnValue({
      data: mockInventoryItems,
      loading: false,
      error: null,
      refetch: vi.fn(),
    });

    const { container } = render(
      <MockProvider>
        <InventoryPage />
      </MockProvider>
    );

    expect(container.querySelector(`.${styles.inventoryList}`)).toBeInTheDocument();
  });

  it('calls refetch on refresh button click', () => {
    const refetchMock = vi.fn();
    (useInventoryItems as any).mockReturnValue({
      data: mockInventoryItems,
      loading: false,
      error: null,
      refetch: refetchMock,
    });

    const { container } = render(
      <MockProvider>
        <InventoryPage />
      </MockProvider>
    );

    const refreshButton = container.querySelector(`.${styles.refreshButton}`) as HTMLButtonElement;
    fireEvent.click(refreshButton);
    expect(refetchMock).toHaveBeenCalledTimes(1);
  });
});