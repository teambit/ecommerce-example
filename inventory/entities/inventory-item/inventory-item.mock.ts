import { v4 as uuid } from 'uuid';
import { InventoryItem } from './inventory-item.js';
import { PlainInventoryItem } from './inventory-item-type.js';

/**
 * Generate a random inventory item
 * @param override - Partial object to override default properties
 * @returns A mocked inventory item
 */
export function mockInventoryItem(override?: Partial<PlainInventoryItem>): InventoryItem {
  const defaultItem: PlainInventoryItem = {
    id: uuid(),
    productId: uuid(),
    name: 'Running Shoes Model X',
    description: 'High-performance running shoes for professional athletes',
    price: 129.99,
    stockLevel: 45,
    location: 'Warehouse A, Shelf B12',
    reorderLevel: 10,
    supplierId: uuid()
  };

  return InventoryItem.from({
    ...defaultItem,
    ...override
  });
}

/**
 * Generate an array of random inventory items
 * @param count - Number of items to generate
 * @returns Array of mocked inventory items
 */
export function mockInventoryItems(count = 5): InventoryItem[] {
  return Array.from({ length: count }, (_, index) => {
    const productNum = index + 1;
    return mockInventoryItem({
      name: `Running Shoes Model ${productNum}`,
      stockLevel: 20 + index * 10,
      reorderLevel: 5 + index,
      location: `Warehouse ${String.fromCharCode(65 + (index % 3))}, Shelf ${String.fromCharCode(65 + index)}${index + 1}`
    });
  });
}