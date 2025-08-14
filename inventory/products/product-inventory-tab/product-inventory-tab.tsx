import { useState, useEffect, useCallback } from 'react';
import classNames from 'classnames';
import { useInventoryItems } from '@shop-online/inventory.hooks.use-inventory';
import { InventoryList } from '@shop-online/inventory.ui.inventory-list';
import { Product } from '@shop-online/products.entities.product';
import styles from './product-inventory-tab.module.scss';

export type ProductInventoryTabProps = {
  /**
   * The ID of the product to display inventory information for
   */
  productId: string;
  /**
   * Optional product instance for mocking or testing
   */
  product?: Product;
  /**
   * Optional CSS class name
   */
  className?: string;
  /**
   * Optional inline styles
   */
  style?: React.CSSProperties;
};

/**
 * A tab component that displays inventory information for a specific product
 * Shows stock levels and provides actions to update quantities
 */
export function ProductInventoryTab({ 
  productId, 
  product, 
  className, 
  style 
}: ProductInventoryTabProps) {
  // Fetch inventory data for the specific product
  const { data: inventoryItems, loading, error, refetch } = useInventoryItems({
    filter: `productId:${productId}`
  });

  const [isUpdating, setIsUpdating] = useState(false);
  const [updateMessage, setUpdateMessage] = useState('');

  // Handle quantity updates
  const handleUpdateQuantity = useCallback(async (itemId: string, newQuantity: number) => {
    try {
      setIsUpdating(true);
      // In a real implementation, this would call a mutation to update the quantity
      console.log(`Updating item ${itemId} to quantity ${newQuantity}`);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // Refetch data after update
      await refetch();
      
      setUpdateMessage('Inventory updated successfully');
      setTimeout(() => setUpdateMessage(''), 3000);
    } catch (err) {
      setUpdateMessage('Failed to update inventory');
      setTimeout(() => setUpdateMessage(''), 3000);
    } finally {
      setIsUpdating(false);
    }
  }, [refetch]);

  // Handle reorder request
  const handleReorder = useCallback((itemId: string) => {
    console.log(`Reorder requested for item ${itemId}`);
    setUpdateMessage('Reorder request sent');
    setTimeout(() => setUpdateMessage(''), 3000);
  }, []);

  if (loading) {
    return (
      <div className={classNames(styles.container, className)} style={style}>
        <div className={styles.loading}>Loading inventory information...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className={classNames(styles.container, className)} style={style}>
        <div className={styles.error}>
          <h3>Error loading inventory</h3>
          <p>{error.message || 'Failed to load inventory data'}</p>
          <button 
            className={styles.retryButton}
            onClick={() => refetch()}
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  if (!inventoryItems || inventoryItems.length === 0) {
    return (
      <div className={classNames(styles.container, className)} style={style}>
        <div className={styles.empty}>
          <h3>No inventory data available</h3>
          <p>There are no inventory items associated with this product.</p>
        </div>
      </div>
    );
  }

  return (
    <div className={classNames(styles.container, className)} style={style}>
      <h2 className={styles.title}>Product Inventory</h2>
      
      {updateMessage && (
        <div className={classNames(styles.message, {
          [styles.success]: updateMessage.includes('success'),
          [styles.error]: updateMessage.includes('Failed')
        })}>
          {updateMessage}
        </div>
      )}
      
      <InventoryList
        items={inventoryItems}
        onUpdateQuantity={handleUpdateQuantity}
        onReorder={handleReorder}
        className={styles.inventoryList}
      />
      
      {isUpdating && (
        <div className={styles.updatingOverlay}>
          <div className={styles.spinner}></div>
          <p>Updating inventory...</p>
        </div>
      )}
    </div>
  );
}