import React from 'react';
import { MemoryRouter } from 'react-router-dom';
import { MockProvider } from '@shop-online/sports-shoes-platform.testing.mock-provider';
import { mockProduct, mockProducts } from '@shop-online/products.entities.product';
import { RelatedProducts } from './related-products.js';

export const BasicRelatedProducts = () => {
  const currentProduct = mockProduct({
    id: '1',
    name: 'Running Shoes Pro',
    categoryId: 'running'
  });
  
  const mockRelatedProducts = mockProducts(4, { categoryId: 'running' });
  
  return (
    <MockProvider mocks={[
      {
        request: { query: /products/i },
        result: {
          data: { products: mockRelatedProducts }
        }
      }
    ]}>
      <RelatedProducts 
        product={currentProduct} 
        onProductClick={(product) => console.log('Product clicked:', product.name)}
      />
    </MockProvider>
  );
};

export const RelatedProductsWithCustomTitle = () => {
  const currentProduct = mockProduct({
    id: '2',
    name: 'Basketball Shoes Elite',
    categoryId: 'basketball'
  });
  
  return (
    <MockProvider mocks={[
      {
        request: { query: /products/i },
        result: {
          data: { products: mockProducts(4, { categoryId: 'basketball' }) }
        }
      }
    ]}>
      <RelatedProducts 
        product={currentProduct}
        title="You might also like"
        viewAllText="Browse all basketball shoes"
      />
    </MockProvider>
  );
};

export const RelatedProductsNoViewAll = () => {
  const currentProduct = mockProduct({
    id: '3',
    name: 'Training Shoes Flex',
    categoryId: 'training'
  });
  
  return (
    <MockProvider mocks={[
      {
        request: { query: /products/i },
        result: {
          data: { products: mockProducts(3, { categoryId: 'training' }) }
        }
      }
    ]}>
      <RelatedProducts 
        product={currentProduct}
        showViewAll={false}
        columns={3}
        limit={3}
      />
    </MockProvider>
  );
};

export const RelatedProductsError = () => {
  const currentProduct = mockProduct({
    id: '4',
    name: 'Lifestyle Shoes Casual',
    categoryId: 'lifestyle'
  });
  
  return (
    <MockProvider mocks={[
      {
        request: { query: /products/i },
        result: {
          errors: [{ message: 'Failed to load related products' }]
        }
      }
    ]}>
      <RelatedProducts product={currentProduct} />
    </MockProvider>
  );
};