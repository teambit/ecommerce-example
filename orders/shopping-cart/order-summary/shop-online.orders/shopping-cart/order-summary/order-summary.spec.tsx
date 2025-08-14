import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { MockProvider } from '@shop-online/sports-shoes-platform.testing.mock-provider';
import { OrderSummary } from './order-summary.js';
import { Cart, mockCart } from '@shop-online/shopping-cart.entities.cart';
import styles from './order-summary.module.scss';

const mockCartData = mockCart({
  items: [
    {
      id: 'item1',
      productId: 'prod1',
      product: {
        id: 'prod1',
        name: 'Ultra Boost Running Shoes',
        price: 149.99,
        image: 'https://example.com/ultra-boost.jpg',
        category: 'RUNNING',
      },
      quantity: 1,
    },
  ],
});

describe('OrderSummary', () => {
  it('should render the order summary with cart items', () => {
    const { container } = render(
      <MemoryRouter>
        <MockProvider
          mocks={[
            {
              request: { query: /GetCart/, variables: {} },
              result: { data: { cart: mockCartData.toObject() } },
            },
          ]}
        >
          <OrderSummary />
        </MockProvider>
      </MemoryRouter>
    );

    expect(container.querySelector(`.${styles.orderSummary}`)).toBeInTheDocument();
    expect(container.querySelector(`.${styles.cartItem}`)).toBeInTheDocument();
    expect(container.querySelector(`.${styles.itemName}`)?.textContent).toBe('Ultra Boost Running Shoes');
  });

  it('should display an empty cart message when the cart is empty', () => {
    const { container } = render(
      <MemoryRouter>
        <MockProvider
          mocks={[
            {
              request: { query: /GetCart/, variables: {} },
              result: { data: { cart: mockCart({ items: [] }).toObject() } },
            },
          ]}
        >
          <OrderSummary />
        </MockProvider>
      </MemoryRouter>
    );

    expect(container.querySelector(`.${styles.emptyCart}`)).toBeInTheDocument();
    expect(container.querySelector(`.${styles.emptyCart} h2`)?.textContent).toBe('Your cart is empty');
  });

  it('should update the address form when input values change', () => {
    const { container } = render(
      <MemoryRouter>
        <MockProvider
          mocks={[
            {
              request: { query: /GetCart/, variables: {} },
              result: { data: { cart: mockCartData.toObject() } },
            },
          ]}
        >
          <OrderSummary />
        </MockProvider>
      </MemoryRouter>
    );

    const streetInput = container.querySelector<HTMLInputElement>('#shipping-street');
    fireEvent.change(streetInput!, { target: { value: '456 New Street' } });
    expect(streetInput?.value).toBe('456 New Street');
  });
});