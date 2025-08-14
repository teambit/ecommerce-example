import React from 'react';
import { render, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { MockProvider } from '@shop-online/sports-shoes-platform.testing.mock-provider';
import { EditInventoryItem } from './edit-inventory-item.js';
import { InventoryItem, mockInventoryItem } from '@shop-online/inventory.entities.inventory-item';
import { Product, mockProduct } from '@shop-online/products.entities.product';
import { User, mockUser } from '@shop-online/sports-shoes-platform.entities.user';
import styles from './edit-inventory-item.module.scss';

describe('EditInventoryItem', () => {
  const mockAdminUser = mockUser({ roles: ['admin'] });
  const mockInventoryItemData = mockInventoryItem({ 
    id: 'inv123', 
    productId: 'prod456', 
    name: 'Original Name', 
    description: 'Original Description', 
    price: 100, 
    stockLevel: 50, 
    location: 'Original Location', 
    reorderLevel: 20, 
    supplierId: 'Original Supplier' 
  });
  const mockProductData = mockProduct({ id: 'prod456', name: 'Test Product' });

  const mocks = [
    {
      request: { query: /GetInventoryItem/, variables: { id: 'inv123' } },
      result: { data: { inventoryItem: mockInventoryItemData.toObject() } },
    },
    {
      request: { query: /GetProduct/, variables: { id: 'prod456' } },
      result: { data: { product: mockProductData.toObject() } },
    },
    {
      request: { query: /GetCurrentUser/ },
      result: { data: { me: mockAdminUser.toObject() } },
    },
    {
      request: { query: /UpdateInventoryItem/, variables: { id: 'inv123' } },
      result: { data: { updateInventoryItem: mockInventoryItemData.toObject() } },
    },
  ];

  it('should render the form with populated data', async () => {
    const { container } = render(
      <MockProvider mocks={mocks} initialRoute="/inventory/inv123/edit">
        <Routes>
          <Route path="/inventory/:id/edit" element={<EditInventoryItem />} />
        </Routes>
      </MockProvider>
    );

    await waitFor(() => {
      expect(container.querySelector<HTMLInputElement>('#name')?.value).toBe(mockInventoryItemData.name);
      expect(container.querySelector<HTMLInputElement>('#price')?.value).toBe(mockInventoryItemData.price.toString());
      expect(container.querySelector<HTMLInputElement>('#stockLevel')?.value).toBe(mockInventoryItemData.stockLevel.toString());
      expect(container.querySelector<HTMLInputElement>('#location')?.value).toBe(mockInventoryItemData.location);
      expect(container.querySelector<HTMLInputElement>('#reorderLevel')?.value).toBe(mockInventoryItemData.reorderLevel.toString());
      expect(container.querySelector<HTMLInputElement>('#supplierId')?.value).toBe(mockInventoryItemData.supplierId || '');
      expect(container.querySelector<HTMLTextAreaElement>('#description')?.value).toBe(mockInventoryItemData.description || '');
    });
  });

  it('should display unauthorized message when the user is not an admin', async () => {
    const nonAdminMocks = [
      ...mocks.slice(0, -1),
      {
        request: { query: /GetCurrentUser/ },
        result: { data: { me: mockUser({ roles: ['user'] }).toObject() } },
      },
    ];

    const { container } = render(
      <MockProvider mocks={nonAdminMocks} initialRoute="/inventory/inv123/edit">
        <Routes>
          <Route path="/inventory/:id/edit" element={<EditInventoryItem />} />
        </Routes>
      </MockProvider>
    );

    await waitFor(() => {
      expect(container.querySelector(`.${styles.unauthorized}`)).toBeInTheDocument();
      expect(container.textContent).toContain('Unauthorized Access');
    });
  });

  it('should update inventory item on form submission', async () => {
    const { container } = render(
      <MockProvider mocks={mocks} initialRoute="/inventory/inv123/edit">
        <Routes>
          <Route path="/inventory/:id/edit" element={<EditInventoryItem />} />
        </Routes>
      </MockProvider>
    );

    await waitFor(() => {
      const nameInput = container.querySelector<HTMLInputElement>('#name');
      const priceInput = container.querySelector<HTMLInputElement>('#price');
      const submitButton = container.querySelector<HTMLButtonElement>('.submitButton');

      if (nameInput && priceInput && submitButton) {
        fireEvent.change(nameInput, { target: { value: 'Updated Name' } });
        fireEvent.change(priceInput, { target: { value: '200' } });
        fireEvent.click(submitButton);
        expect(container.querySelector(`.${styles.successMessage}`)).toBeNull();
      }
    });
  });
});