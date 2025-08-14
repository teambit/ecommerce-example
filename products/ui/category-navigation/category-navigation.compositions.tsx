import React from 'react';
import { MemoryRouter } from 'react-router-dom';
import { MockProvider } from '@shop-online/sports-shoes-platform.testing.mock-provider';
import { mockProductCategories } from '@shop-online/products.entities.product-category';
import { CategoryNavigation } from './category-navigation.js';

const mockCategories = mockProductCategories([
  { name: 'Running', description: 'Running shoes for all surfaces' },
  { name: 'Basketball', description: 'Basketball shoes for indoor courts' },
  { name: 'Training', description: 'Training shoes for gym workouts' },
  { name: 'Lifestyle', description: 'Casual shoes for everyday wear' },
  { name: 'Soccer', description: 'Soccer cleats for field play' }
]);

export const HorizontalCategoryNavigation = () => {
  return (
    <MockProvider>
      <CategoryNavigation 
        categories={mockCategories} 
        orientation="horizontal"
      />
    </MockProvider>
  );
};

export const VerticalCategoryNavigation = () => {
  return (
    <MockProvider>
      <CategoryNavigation 
        categories={mockCategories} 
        orientation="vertical"
      />
    </MockProvider>
  );
};

export const WithActiveCategoryHighlighted = () => {
  return (
    <MockProvider>
      <CategoryNavigation 
        categories={mockCategories} 
        activeCategoryId={mockCategories[1].id}
      />
    </MockProvider>
  );
};

export const WithCustomBasePath = () => {
  return (
    <MockProvider>
      <CategoryNavigation 
        categories={mockCategories} 
        basePath="/shop/categories"
      />
    </MockProvider>
  );
};