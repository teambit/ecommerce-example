import React from 'react';
import { render, fireEvent } from '@testing-library/react';
import { InventoryList } from './inventory-list.js';
import { mockInventoryItems, InventoryItem } from '@shop-online/inventory.entities.inventory-item';
import { MockProvider } from '@shop-online/sports-shoes-platform.testing.mock-provider';
import styles from './inventory-list.module.scss';

describe('InventoryList', () => {
  it('should render inventory items', () => {
    const items = mockInventoryItems(2);
    const { container } = render(
      <MockProvider>
        <InventoryList items={items} />
      </MockProvider>
    );

    const row1 = container.querySelector(`[key="${items[0].id}"]`);
    expect(row1).toBeInTheDocument();

    const row2 = container.querySelector(`[key="${items[1].id}"]`);
    expect(row2).toBeInTheDocument();
  });

  it('should display "No inventory items found" when items array is empty', () => {
    const { container } = render(
      <MockProvider>
        <InventoryList items={[]} />
      </MockProvider>
    );

    const emptyState = container.querySelector(`.${styles.emptyState}`);
    expect(emptyState).toBeInTheDocument();
    expect((emptyState as HTMLElement).textContent).toBe('No inventory items found');
  });

  it('should allow editing and saving the quantity of an item', () => {
    const items = mockInventoryItems(1);
    const onUpdateQuantity = vi.fn();
    const { container } = render(
      <MockProvider>
        <InventoryList items={items} onUpdateQuantity={onUpdateQuantity} />
      </MockProvider>
    );

    const editButton = container.querySelector(`.${styles.editButton}`) as HTMLButtonElement;
    fireEvent.click(editButton);

    const quantityInput = container.querySelector(`.${styles.quantityInput}`) as HTMLInputElement;
    fireEvent.change(quantityInput, { target: { value: '15' } });

    const saveButton = container.querySelector(`.${styles.saveButton}`) as HTMLButtonElement;
    fireEvent.click(saveButton);

    expect(onUpdateQuantity).toHaveBeenCalledWith(items[0].id, 15);
  });
});