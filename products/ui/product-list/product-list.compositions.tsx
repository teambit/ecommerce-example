import { MemoryRouter } from 'react-router-dom';
import { MockProvider } from '@shop-online/sports-shoes-platform.testing.mock-provider';
import { ShopOnlineTheme } from '@shop-online/design.shop-online-theme';
import { mockProducts, Product } from '@shop-online/products.entities.product';
import { ProductList } from './product-list.js';

export const BasicProductList = () => {
  return (
    <MemoryRouter>
      <ShopOnlineTheme>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <ProductList 
            products={mockProducts(6)}
            columns={3}
          />
        </div>
      </ShopOnlineTheme>
    </MemoryRouter>
  );
};

export const WithDifferentColumnCount = () => {
  return (
    <MockProvider>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <ProductList 
          products={mockProducts(4)}
          columns={2}
        />
      </div>
    </MockProvider>
  );
};

export const WithAddToCartFunctionality = () => {
  const handleAddToCart = (product: Product) => {
    console.log('Added to cart:', product.toObject().name);
  };

  const handleProductClick = (product: Product) => {
    console.log('Product clicked:', product.toObject().name);
  };

  return (
    <MockProvider>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <ProductList 
          products={mockProducts(6, { categoryId: 'running' })}
          columns={3}
          onAddToCart={handleAddToCart}
          onProductClick={handleProductClick}
        />
      </div>
    </MockProvider>
  );
};

export const LoadingState = () => {
  return (
    <MockProvider>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <ProductList 
          loading={true}
          columns={3}
        />
      </div>
    </MockProvider>
  );
};

export const EmptyState = () => {
  return (
    <MockProvider>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <ProductList 
          products={[]}
          columns={3}
        />
      </div>
    </MockProvider>
  );
};