import React from 'react';
import { render, fireEvent, waitFor } from '@testing-library/react';
import { CreateInventoryItem } from './create-inventory-item.js';
import { MockProvider } from '@shop-online/sports-shoes-platform.testing.mock-provider';
import { mockUser, User } from '@shop-online/sports-shoes-platform.entities.user';
import styles from './create-inventory-item.module.scss';
import { MemoryRouter } from 'react-router-dom';

describe('CreateInventoryItem', () => {
  const adminUser = mockUser({
    id: 'admin1',
    username: 'admin',
    email: 'admin@sportsshoes.com',
    roles: ['admin']
  });

  it('renders the form', () => {
    const { container } = render(
      <MockProvider>
        <CreateInventoryItem />
      </MockProvider>
    );

    const header = container.querySelector(`.${styles.header} h1`);
    expect(header).toBeInTheDocument();
  });

  it('updates input values', () => {
    const { container } = render(
      <MockProvider mocks={[]}>
        <CreateInventoryItem />
      </MockProvider>
    );

    const productIdInput = container.querySelector<HTMLInputElement>('#productId');
    fireEvent.change(productIdInput, { target: { value: 'test-product' } });
    expect(productIdInput.value).toBe('test-product');
  });

  it('shows error message when submitting with invalid stock level', async () => {
    const { container } = render(
      <MockProvider mocks={[]}>
        <CreateInventoryItem />
      </MockProvider>
    );

    const productIdInput = container.querySelector<HTMLInputElement>('#productId');
    const stockLevelInput = container.querySelector<HTMLInputElement>('#stockLevel');
    const submitButton = container.querySelector<HTMLButtonElement>(`.${styles.submitButton}`);

    fireEvent.change(productIdInput, { target: { value: 'test-product' } });
    fireEvent.change(stockLevelInput, { target: { value: '-1' } });
    fireEvent.click(submitButton);

    await waitFor(() => {
      const errorElement = container.querySelector(`.${styles.error}`);
      expect(errorElement).toBeInTheDocument();
    });
  });
});