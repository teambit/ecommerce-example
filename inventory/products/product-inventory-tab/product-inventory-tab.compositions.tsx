import { MockProvider } from '@shop-online/sports-shoes-platform.testing.mock-provider';
import { mockProduct } from '@shop-online/products.entities.product';
import { ProductInventoryTab } from './product-inventory-tab.js';

const mockInventoryItems = [
  {
    id: 'inv-001',
    productId: 'shoe-123',
    name: 'Running Shoe - Size 9',
    stockLevel: 24,
    reorderLevel: 10,
    location: 'Warehouse A',
    supplierId: 'sup-001',
    lastUpdated: '2023-08-15T10:30:00Z'
  },
  {
    id: 'inv-002',
    productId: 'shoe-123',
    name: 'Running Shoe - Size 10',
    stockLevel: 8,
    reorderLevel: 10,
    location: 'Warehouse A',
    supplierId: 'sup-001',
    lastUpdated: '2023-08-15T10:30:00Z'
  },
  {
    id: 'inv-003',
    productId: 'shoe-123',
    name: 'Running Shoe - Size 11',
    stockLevel: 15,
    reorderLevel: 10,
    location: 'Warehouse B',
    supplierId: 'sup-001',
    lastUpdated: '2023-08-15T10:30:00Z'
  }
];

const inventoryMocks = [
  {
    request: {
      query: 'GET_INVENTORY_ITEMS',
      variables: { filter: 'productId:shoe-123' }
    },
    result: {
      data: {
        inventoryItems: mockInventoryItems
      }
    }
  }
];

export const BasicProductInventoryTab = () => {
  return (
    <MockProvider mocks={inventoryMocks}>
      <ProductInventoryTab 
        productId="shoe-123"
        product={mockProduct({ id: 'shoe-123', name: 'Running Shoes', price: 99.99 })}
      />
    </MockProvider>
  );
};

export const LoadingInventoryTab = () => {
  // Mock that will delay response
  const loadingMocks = [
    {
      request: {
        query: 'GET_INVENTORY_ITEMS',
        variables: { filter: 'productId:shoe-456' }
      },
      result: {
        data: {
          inventoryItems: []
        }
      },
      delay: 10000 // This will keep the loading state visible
    }
  ];

  return (
    <MockProvider mocks={loadingMocks}>
      <ProductInventoryTab 
        productId="shoe-456"
        product={mockProduct({ id: 'shoe-456', name: 'Basketball Shoes', price: 129.99 })}
      />
    </MockProvider>
  );
};

export const EmptyInventoryTab = () => {
  // Mock with empty inventory data
  const emptyMocks = [
    {
      request: {
        query: 'GET_INVENTORY_ITEMS',
        variables: { filter: 'productId:shoe-789' }
      },
      result: {
        data: {
          inventoryItems: []
        }
      }
    }
  ];

  return (
    <MockProvider mocks={emptyMocks}>
      <ProductInventoryTab 
        productId="shoe-789"
        product={mockProduct({ id: 'shoe-789', name: 'Soccer Cleats', price: 89.99 })}
      />
    </MockProvider>
  );
};