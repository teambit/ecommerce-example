import { Routes, Route } from 'react-router-dom';
import { MockProvider } from '@shop-online/sports-shoes-platform.testing.mock-provider';
import { Product } from '@shop-online/products.entities.product';
import { User } from '@shop-online/sports-shoes-platform.entities.user';
import { EditProduct } from './edit-product.js';

// Mock data
// const mockUser = new User(
//   '1',
//   'admin@shop.com',
//   'admin',
//   'Admin User',
//   'https://i.pravatar.cc/150?u=admin',
//   ['admin'],
//   '2023-01-01',
//   '2023-01-01'
// );

const mockProduct = new Product(
  '123',
  'Nike Air Zoom',
  'Lightweight running shoes with excellent cushioning.',
  149.99,
  'https://images.example.com/nike-air-zoom.jpg',
  'cat-running'
);

const mockCategories = [
  { id: 'cat-running', name: 'Running' },
  { id: 'cat-basketball', name: 'Basketball' },
  { id: 'cat-training', name: 'Training' },
  { id: 'cat-lifestyle', name: 'Lifestyle' },
];

// Apollo mock resolvers
const mocks = [
  {
    request: {
      query: 'GetProduct',
      variables: { id: '123' },
    },
    result: {
      data: {
        getProduct: mockProduct.toObject(),
      },
    },
  },
  {
    request: {
      query: 'ListProductCategories',
    },
    result: {
      data: {
        listProductCategories: mockCategories,
      },
    },
  },
  {
    request: {
      query: 'UpdateProduct',
      variables: { input: { id: '123', name: 'Nike Air Zoom', price: 149.99, categoryId: 'cat-running' } },
    },
    result: {
      data: {
        updateProduct: mockProduct.toObject(),
      },
    },
  },
];

export const AdminEditProduct = () => {
  return (
    <MockProvider mocks={mocks} initialRoute="/products/123">
      <Routes>
        <Route path="/products/:productId" element={<EditProduct />} />
      </Routes>
    </MockProvider>
  );
};

export const LoadingState = () => {
  // Only provide a partial mock to demonstrate loading state
  const loadingMocks = [
    {
      request: {
        query: 'GetProduct',
        variables: { id: '123' },
      },
      result: {
        data: {
          getProduct: null,
        },
      },
      delay: 10000, // Long delay to ensure loading state is shown
    },
  ];

  return (
    <MockProvider mocks={loadingMocks} initialRoute="/products/123">
      <Routes>
        <Route path="/products/:productId" element={<EditProduct />} />
      </Routes>
    </MockProvider>
  );
};

export const UnauthorizedAccess = () => {
  // Creating a regular user without admin role
  // const regularUser = new User(
  //   '2',
  //   'user@shop.com',
  //   'regular',
  //   'Regular User',
  //   'https://i.pravatar.cc/150?u=user',
  //   ['customer'],
  //   '2023-01-01',
  //   '2023-01-01'
  // );

  return (
    <MockProvider mocks={mocks} initialRoute="/products/123">
      <Routes>
        <Route path="/products/:productId" element={<EditProduct />} />
      </Routes>
    </MockProvider>
  );
};