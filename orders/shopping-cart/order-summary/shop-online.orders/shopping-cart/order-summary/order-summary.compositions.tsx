import React from 'react';
import { MemoryRouter } from 'react-router-dom';
import { MockProvider } from '@shop-online/sports-shoes-platform.testing.mock-provider';
import { ShopOnlineTheme } from '@shop-online/design.shop-online-theme';
import { OrderSummary } from './order-summary.js';
import { Cart } from '@shop-online/shopping-cart.entities.cart';
import { Order } from '@shop-online/orders.entities.order';

// Mock data
const mockCartData = new Cart(
  'cart123',
  [
    {
      id: 'item1',
      productId: 'prod1',
      product: {
        id: 'prod1',
        name: 'Ultra Boost Running Shoes',
        price: 149.99,
        image: 'https://example.com/ultra-boost.jpg',
        category: 'RUNNING'
      },
      quantity: 1
    },
    {
      id: 'item2',
      productId: 'prod2',
      product: {
        id: 'prod2',
        name: 'Performance Basketball Shoes',
        price: 129.99,
        image: 'https://example.com/basketball-shoes.jpg',
        category: 'BASKETBALL'
      },
      quantity: 2
    }
  ],
  '2023-06-15T10:30:00Z',
  '2023-06-15T10:30:00Z'
);

// Shipping and billing addresses
const shippingAddress = {
  street: '123 Runner Ave',
  city: 'Sports City',
  state: 'SC',
  zip: '12345',
  country: 'United States'
};

const billingAddress = {
  street: '456 Athlete Blvd',
  city: 'Fitness Town',
  state: 'FT',
  zip: '67890',
  country: 'United States'
};

// Complete order summary with mock cart
export const BasicOrderSummary = () => {
  const handleOrderSubmit = (order: Order) => {
    console.log('Order submitted:', order);
  };

  return (
    <MemoryRouter>
      <ShopOnlineTheme>
        <div style={{ padding: '20px' }}>
          <MockProvider
            mocks={[
              {
                request: { query: /GetCart/, variables: {} },
                result: { data: { cart: mockCartData.toObject() } }
              }
            ]}
          >
            <OrderSummary 
              onSubmit={handleOrderSubmit}
              shippingAddress={shippingAddress}
              billingAddress={billingAddress}
            />
          </MockProvider>
        </div>
      </ShopOnlineTheme>
    </MemoryRouter>
  );
};

// Empty cart state
export const EmptyCartOrderSummary = () => {
  return (
    <MemoryRouter>
      <ShopOnlineTheme>
        <div style={{ padding: '20px' }}>
          <MockProvider
            mocks={[
              {
                request: { query: /GetCart/, variables: {} },
                result: { data: { cart: new Cart('empty123', [], '2023-06-15T10:30:00Z', '2023-06-15T10:30:00Z').toObject() } }
              }
            ]}
          >
            <OrderSummary />
          </MockProvider>
        </div>
      </ShopOnlineTheme>
    </MemoryRouter>
  );
};

// Loading state
export const LoadingOrderSummary = () => {
  return (
    <MemoryRouter>
      <ShopOnlineTheme>
        <div style={{ padding: '20px' }}>
          <MockProvider
            mocks={[
              {
                request: { query: /GetCart/, variables: {} },
                result: { loading: true }
              }
            ]}
          >
            <OrderSummary />
          </MockProvider>
        </div>
      </ShopOnlineTheme>
    </MemoryRouter>
  );
};