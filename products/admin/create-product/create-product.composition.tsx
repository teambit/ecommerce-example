import { MemoryRouter } from 'react-router-dom';
import { MockProvider } from '@shop-online/sports-shoes-platform.testing.mock-provider';
import { User } from '@shop-online/sports-shoes-platform.entities.user';
import { ProductCategory } from '@shop-online/products.entities.product-category';
import { CreateProduct } from './create-product.js';

// const mockAdminUser = new User(
//   '123',
//   'admin@shop-online.com',
//   'admin',
//   'Admin User',
//   'https://example.com/avatar.jpg',
//   ['admin'],
//   '2023-01-01',
//   '2023-01-01'
// );

const mockCategories = [
  new ProductCategory('1', 'Running', 'Running shoes for all terrain'),
  new ProductCategory('2', 'Basketball', 'High-performance basketball shoes'),
  new ProductCategory('3', 'Training', 'Versatile shoes for gym and training'),
  new ProductCategory('4', 'Lifestyle', 'Casual everyday shoes')
];

// Mock data for the useProductCategories hook
const productCategoriesMock = {
  data: {
    listProductCategories: mockCategories.map(category => category.toObject())
  },
  loading: false,
  error: null
};

// Basic rendering with admin user
export const AdminCreateProduct = () => {
  const mocks = [
    {
      request: {
        query: 'GET_PRODUCT_CATEGORIES',
      },
      result: productCategoriesMock
    }
  ];

  return (
    <MockProvider mocks={mocks}>
      <MemoryRouter>
        <CreateProduct />
      </MemoryRouter>
    </MockProvider>
  );
};

// Loading state for categories
export const LoadingCategoriesState = () => {
  const loadingMock = {
    data: { listProductCategories: [] },
    loading: true,
    error: null
  };

  const mocks = [
    {
      request: {
        query: 'GET_PRODUCT_CATEGORIES',
      },
      result: loadingMock
    }
  ];

  return (
    <MockProvider mocks={mocks}>
      <MemoryRouter>
        <CreateProduct />
      </MemoryRouter>
    </MockProvider>
  );
};

// Non-admin user - access denied
export const NonAdminUser = () => {
  // const regularUser = new User(
  //   '456',
  //   'user@shop-online.com',
  //   'user',
  //   'Regular User',
  //   'https://example.com/user-avatar.jpg',
  //   ['customer'],
  //   '2023-01-01',
  //   '2023-01-01'
  // );

  const mocks = [
    {
      request: {
        query: 'GET_PRODUCT_CATEGORIES',
      },
      result: productCategoriesMock
    }
  ];

  return (
    <MockProvider mocks={mocks}>
      <MemoryRouter>
        <CreateProduct />
      </MemoryRouter>
    </MockProvider>
  );
};