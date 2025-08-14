import React from 'react';
import { MemoryRouter } from 'react-router-dom';
import { SearchPage } from './search-page.js';

// Mock the window.location to avoid errors in the compositions
// This is needed because the SearchPage component interacts with URL parameters
Object.defineProperty(window, 'location', {
  writable: true,
  value: {
    search: '?q=running+shoes',
    href: '/search?q=running+shoes'
  }
});

// Basic search page composition with mocked search results
export const BasicSearchPage = () => {
  // Mock the useSearch hook by setting up window mock
  Object.defineProperty(window, 'mockSearchResults', {
    value: {
      query: 'running shoes',
      results: [
        {
          id: '1',
          title: 'Nike Air Zoom Pegasus',
          description: 'Iconic running shoes with responsive cushioning.',
          imageUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff',
          data: {
            price: 120,
            category: 'Running',
            sizes: ['7', '8', '9', '10', '11'],
            createdAt: '2023-01-15T00:00:00Z'
          }
        },
        {
          id: '2',
          title: 'Adidas Ultraboost',
          description: 'Energy-returning running shoes for ultimate comfort.',
          imageUrl: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5',
          data: {
            price: 180,
            category: 'Running',
            sizes: ['8', '9', '10', '11', '12'],
            createdAt: '2023-02-10T00:00:00Z'
          }
        },
        {
          id: '3',
          title: 'New Balance Fresh Foam',
          description: 'Plush cushioning for a smooth ride.',
          imageUrl: 'https://images.unsplash.com/photo-1539185441755-769473a23570',
          data: {
            price: 130,
            category: 'Running',
            sizes: ['7.5', '8.5', '9.5', '10.5'],
            createdAt: '2023-03-05T00:00:00Z'
          }
        }
      ]
    }
  });

  return (
    <MemoryRouter initialEntries={['/search?q=running+shoes']}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <SearchPage />
      </div>
    </MemoryRouter>
  );
};

// Search page with no results
export const EmptySearchPage = () => {
  // Mock empty search results
  Object.defineProperty(window, 'mockSearchResults', {
    value: {
      query: 'nonexistent product',
      results: []
    }
  });
  
  // Mock URL for empty search
  Object.defineProperty(window, 'location', {
    writable: true,
    value: {
      search: '?q=nonexistent+product',
      href: '/search?q=nonexistent+product'
    }
  });

  return (
    <MemoryRouter initialEntries={['/search?q=nonexistent+product']}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <SearchPage />
      </div>
    </MemoryRouter>
  );
};

// Search page with loading state
export const LoadingSearchPage = () => {
  // Mock loading state by setting loading to true
  Object.defineProperty(window, 'mockSearchResults', {
    value: {
      query: 'basketball shoes',
      results: [],
      loading: true
    }
  });
  
  // Mock URL for loading state
  Object.defineProperty(window, 'location', {
    writable: true,
    value: {
      search: '?q=basketball+shoes',
      href: '/search?q=basketball+shoes'
    }
  });

  return (
    <MemoryRouter initialEntries={['/search?q=basketball+shoes']}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <SearchPage />
      </div>
    </MemoryRouter>
  );
};