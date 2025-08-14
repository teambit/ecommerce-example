import { useState } from 'react';
import { MockProvider } from '@shop-online/sports-shoes-platform.testing.mock-provider';
import { InventoryItem, mockInventoryItems } from '@shop-online/inventory.entities.inventory-item';
import { InventoryList } from './inventory-list.js';

export const BasicInventoryList = () => {
  const inventoryItems = mockInventoryItems(5);
  
  return (
    <MockProvider>
      <InventoryList items={inventoryItems} />
    </MockProvider>
  );
};

export const LowStockInventoryList = () => {
  const lowStockItems = mockInventoryItems(3).map(item => {
    const plainItem = item.toObject();
    // Set stock level below reorder level to trigger low stock warning
    return InventoryItem.from({
      ...plainItem,
      stockLevel: plainItem.reorderLevel - 2
    });
  });
  
  return (
    <MockProvider>
      <InventoryList items={lowStockItems} />
    </MockProvider>
  );
};

export const WithInventoryActions = () => {
  const [items, setItems] = useState<InventoryItem[]>(mockInventoryItems(4));

  const handleUpdateQuantity = (itemId: string, newQuantity: number) => {
    setItems(prevItems => 
      prevItems.map(item => 
        item.id === itemId 
          ? InventoryItem.from({...item.toObject(), stockLevel: newQuantity}) 
          : item
      )
    );
  };

  const handleReorder = (itemId: string) => {
    // Simulate a reorder by adding 10 units to the stock
    setItems(prevItems => 
      prevItems.map(item => 
        item.id === itemId 
          ? InventoryItem.from({...item.toObject(), stockLevel: item.stockLevel + 10}) 
          : item
      )
    );
  };

  return (
    <MockProvider>
      <div style={{ maxWidth: '100%' }}>
        <h3>Inventory with Editable Actions</h3>
        <p>Try editing quantities or reordering low stock items</p>
        <InventoryList 
          items={items} 
          onUpdateQuantity={handleUpdateQuantity} 
          onReorder={handleReorder} 
        />
      </div>
    </MockProvider>
  );
};

export const EmptyInventoryList = () => {
  return (
    <MockProvider>
      <InventoryList items={[]} />
    </MockProvider>
  );
};