import React from 'react';
import { MemoryRouter } from 'react-router-dom';
import { MockProvider } from '@shop-online/sports-shoes-platform.testing.mock-provider';
import { ShopOnlineTheme } from '@shop-online/design.shop-online-theme';
import { ShoppingCartIcon } from './shopping-cart-icon.js';

const mockCart = {
  items: [
    { id: '1', productId: 'shoe-123', quantity: 1, price: 99.99, name: 'Running Shoes' },
    { id: '2', productId: 'shoe-456', quantity: 2, price: 79.99, name: 'Basketball Shoes' }
  ],
  total: 259.97
};

const emptyCart = {
  items: [],
  total: 0
};

export const BasicShoppingCartIcon = () => {
  return (
    <MemoryRouter>
      <ShopOnlineTheme>
        <div style={{ padding: '20px', display: 'flex', justifyContent: 'flex-end' }}>
          <ShoppingCartIcon />
        </div>
      </ShopOnlineTheme>
    </MemoryRouter>
  );
};

export const WithItemsInCart = () => {
  return (
    <MockProvider initialRoute="/" mocks={[{ result: { cart: mockCart } }]}>
      <div style={{ padding: '20px', display: 'flex', justifyContent: 'flex-end' }}>
        <ShoppingCartIcon />
      </div>
    </MockProvider>
  );
};

export const WithEmptyCart = () => {
  return (
    <MockProvider initialRoute="/" mocks={[{ result: { cart: emptyCart } }]}>
      <div style={{ padding: '20px', display: 'flex', justifyContent: 'flex-end' }}>
        <ShoppingCartIcon />
      </div>
    </MockProvider>
  );
};