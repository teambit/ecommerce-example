import { InventoryItem } from './inventory-item.js';

describe('InventoryItem', () => {
  it('should create an InventoryItem instance', () => {
    const item = new InventoryItem(
      '123',
      '456',
      'Test Item',
      'A test item',
      10,
      5,
      'location',
      2,
      '789'
    );
    expect(item).toBeInstanceOf(InventoryItem);
  });

  it('should correctly determine if an item needs reordering', () => {
    const item = new InventoryItem(
      '123',
      '456',
      'Test Item',
      'A test item',
      10,
      1,
      'location',
      2,
      '789'
    );
    expect(item.needsReorder).toBe(true);

    const item2 = new InventoryItem(
      '123',
      '456',
      'Test Item',
      'A test item',
      10,
      3,
      'location',
      2,
      '789'
    );
    expect(item2.needsReorder).toBe(false);
  });

  it('should serialize to a plain object', () => {
    const item = new InventoryItem(
      '123',
      '456',
      'Test Item',
      'A test item',
      10,
      5,
      'location',
      2,
      '789'
    );
    const plainObject = item.toObject();
    expect(plainObject).toEqual({
      id: '123',
      productId: '456',
      name: 'Test Item',
      description: 'A test item',
      price: 10,
      stockLevel: 5,
      location: 'location',
      reorderLevel: 2,
      supplierId: '789'
    });
  });
});