import React from 'react';
import { MockProvider } from './mock-provider.js';
import { useIsMock } from './use-is-mock.js';

/**
 * Example of a component that uses the useIsMock hook
 */
const MockAwareComponent = () => {
  const isMock = useIsMock();
  return (
    <div style={{ 
      padding: '20px', 
      backgroundColor: isMock ? 'var(--surface-primary)' : 'var(--surface-background)', 
      borderRadius: '8px', 
      color: isMock ? '#ffffff' : 'var(--text-color)'
    }}>
      {isMock ? 'Running in mock mode!' : 'Not in mock mode'}
    </div>
  );
};

/**
 * Basic usage example of MockProvider
 */
export const BasicMockProvider = () => {
  return (
    <MockProvider>
      <MockAwareComponent />
    </MockProvider>
  );
};

/**
 * MockProvider without theme
 */
export const MockProviderNoTheme = () => {
  return (
    <MockProvider noTheme>
      <div style={{ padding: '20px', border: '1px solid #ccc', borderRadius: '8px' }}>
        Component rendered without theme
      </div>
    </MockProvider>
  );
};

/**
 * MockProvider with custom route
 */
export const MockProviderWithCustomRoute = () => {
  return (
    <MockProvider initialRoute="/products/123">
      <div style={{ padding: '20px', backgroundColor: 'var(--surface-secondary)', borderRadius: '8px' }}>
        Router initialized with path: /products/123
      </div>
    </MockProvider>
  );
};

/**
 * MockProvider with Apollo mocks
 */
export const MockProviderWithApolloMocks = () => {
  const mocks = [
    {
      request: {
        query: `
          query GetProduct {
            product {
              id
              name
              price
            }
          }
        `,
      },
      result: {
        data: {
          product: {
            id: '1',
            name: 'Running Shoes X1',
            price: 129.99,
          },
        },
      },
    },
  ];

  return (
    <MockProvider mocks={mocks}>
      <div style={{ padding: '20px', backgroundColor: 'var(--surface-primary)', borderRadius: '8px', color: '#ffffff !important' }}>
        Configured with Apollo mocks for product query
      </div>
    </MockProvider>
  );
};