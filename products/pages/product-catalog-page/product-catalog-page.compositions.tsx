import { MemoryRouter } from 'react-router-dom';
import { Product, mockProducts } from '@shop-online/products.entities.product';
import { MockProvider } from '@shop-online/sports-shoes-platform.testing.mock-provider';
import { ShopOnlineTheme } from '@shop-online/design.shop-online-theme';
import { ProductCatalogPage } from './product-catalog-page.js';

// Mock data for the Apollo client
const mockProductsData = mockProducts(8);

// Apollo mock resolvers
const mocks = [
  {
    request: {
      query: 'LIST_PRODUCTS',
      variables: { options: { limit: 12 } }
    },
    result: {
      data: {
        listProducts: mockProductsData
      }
    }
  },
  {
    request: {
      query: 'LIST_PRODUCTS',
      variables: { options: { limit: 12, categoryId: 'running' } }
    },
    result: {
      data: {
        listProducts: mockProductsData.filter(p => p.categoryId === 'running')
      }
    }
  }
];

export const BasicProductCatalog = () => {
  return (
    <MockProvider mocks={mocks} initialRoute="/products">
      <ProductCatalogPage />
    </MockProvider>
  );
};

export const WithCategoryFilter = () => {
  return (
    <MockProvider mocks={mocks} initialRoute="/products?category=running">
      <ProductCatalogPage />
    </MockProvider>
  );
};

export const WithSearchFilter = () => {
  return (
    <MockProvider mocks={mocks} initialRoute="/products?q=Ultra">
      <ProductCatalogPage />
    </MockProvider>
  );
};

export const ResponsiveProductCatalog = () => {
  return (
    <div style={{ width: '768px', border: '1px solid #ddd' }}>
      <MockProvider mocks={mocks} initialRoute="/products">
        <ProductCatalogPage />
      </MockProvider>
    </div>
  );
};