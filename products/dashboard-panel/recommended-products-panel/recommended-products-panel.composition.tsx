/* eslint-disable no-console */
import { MemoryRouter } from 'react-router-dom';
import { ShopOnlineTheme } from '@shop-online/design.shop-online-theme';
import { MockProvider } from '@shop-online/sports-shoes-platform.testing.mock-provider';
import { RecommendedProductsPanel } from './recommended-products-panel.js';

// Mock categories for the examples
const mockCategories = [
  { id: 'running', name: 'Running', description: 'Running shoes', price: 0, imageUrl: '', categoryId: '' },
  { id: 'basketball', name: 'Basketball', description: 'Basketball shoes', price: 0, imageUrl: '', categoryId: '' },
  { id: 'training', name: 'Training', description: 'Training shoes', price: 0, imageUrl: '', categoryId: '' },
  { id: 'lifestyle', name: 'Lifestyle', description: 'Lifestyle shoes', price: 0, imageUrl: '', categoryId: '' }
];

export const BasicRecommendedProductsPanel = () => {
  return (
    <MockProvider>
      <RecommendedProductsPanel />
    </MockProvider>
  );
};

export const WithCustomTitleAndCategories = () => {
  return (
    <MockProvider>
      <RecommendedProductsPanel 
        title="Recommended Running Shoes" 
        categories={mockCategories}
        limit={3}
        columns={3}
      />
    </MockProvider>
  );
};

export const ThreeColumnLayout = () => {
  const handleProductClick = (product) => {
    console.log('Product clicked:', product.name);
  };
  
  const handleAddToCart = (product) => {
    console.log('Added to cart:', product.name);
  };
  
  return (
    <MockProvider>
      <RecommendedProductsPanel 
        title="Recently Viewed"
        limit={6}
        columns={3}
        onProductClick={handleProductClick}
        onAddToCart={handleAddToCart}
        basePath="/catalog"
      />
    </MockProvider>
  );
};

export const StandaloneWithRouterAndTheme = () => {
  // For cases where MockProvider is not available
  return (
    <MemoryRouter>
      <ShopOnlineTheme>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <RecommendedProductsPanel 
            title="Trending Now"
            categories={mockCategories.slice(0, 3)}
            limit={4}
            columns={4}
          />
        </div>
      </ShopOnlineTheme>
    </MemoryRouter>
  );
};