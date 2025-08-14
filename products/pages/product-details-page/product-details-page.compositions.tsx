/* eslint-disable jsx-a11y/accessible-emoji */
/* eslint-disable react/no-unescaped-entities */
import React from 'react';
import { MemoryRouter } from 'react-router-dom';
import { MockProvider } from '@shop-online/sports-shoes-platform.testing.mock-provider';
import { ShopOnlineTheme } from '@shop-online/design.shop-online-theme';
import { ProductDetailsPage } from './product-details-page.js';

// Mock tab component
const SpecificationsTab = ({ product }: { product: any }) => (
  <div>
    <h3>Specifications</h3>
    <p>Material: Premium Leather</p>
    <p>Sole: Rubber</p>
    <p>Weight: 350g</p>
    <p>Made in: Italy</p>
  </div>
);

// Mock tab component
const ReviewsTab = ({ product }: { product: any }) => (
  <div>
    <h3>Reviews for {product.name}</h3>
    <p>⭐⭐⭐⭐⭐ "These shoes are fantastic!" - John D.</p>
    <p>⭐⭐⭐⭐ "Great comfort, but runs a bit small." - Sarah P.</p>
    <p>⭐⭐⭐⭐⭐ "Best running shoes I've ever owned." - Mike T.</p>
  </div>
);

// Mock product data for testing
const mockProduct = {
  id: '1',
  name: 'Ultra Boost Running Shoes',
  description: 'Experience superior comfort and energy return with these premium running shoes. Designed for serious runners who demand the best in performance and style.',
  price: 149.99,
  imageUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff',
  categoryId: 'running'
};

// Apollo mock resolver for the product query
const mocks = [
  {
    request: {
      query: undefined, // In a real implementation, this would be the actual query
      variables: { id: '1' }
    },
    result: {
      data: {
        product: mockProduct
      }
    }
  },
  {
    request: {
      query: undefined, // In a real implementation, this would be the actual query
      variables: { id: '2' }
    },
    result: {
      data: {
        product: {
          ...mockProduct,
          id: '2',
          name: 'Air Zoom Basketball Shoes',
          description: 'Dominate the court with these high-performance basketball shoes. Enhanced ankle support and responsive cushioning for explosive moves.',
          price: 189.99,
          categoryId: 'basketball'
        }
      }
    }
  }
];

export const BasicProductDetailsPage = () => {
  return (
    <MockProvider mocks={mocks}>
      <ProductDetailsPage productId="1" />
    </MockProvider>
  );
};

export const WithCustomTabs = () => {
  const customTabs = [
    {
      id: 'specifications',
      label: 'Specifications',
      component: SpecificationsTab
    },
    {
      id: 'reviews',
      label: 'Reviews',
      component: ReviewsTab
    }
  ];

  return (
    <MockProvider mocks={mocks}>
      <ProductDetailsPage productId="1" tabs={customTabs} />
    </MockProvider>
  );
};

export const BasketballShoeDetails = () => {
  return (
    <MemoryRouter>
      <ShopOnlineTheme>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <ProductDetailsPage productId="2" />
        </div>
      </ShopOnlineTheme>
    </MemoryRouter>
  );
};