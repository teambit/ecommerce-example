import React, { useCallback, useState } from 'react';
import { useInventoryItems } from '@shop-online/inventory.hooks.use-inventory';
import { InventoryList } from '@shop-online/inventory.ui.inventory-list';
import classNames from 'classnames';
import styles from './inventory-page.module.scss';

export type InventoryPageProps = {
  /**
   * Additional class name for the inventory page
   */
  className?: string;
  
  /**
   * Additional inline styles
   */
  style?: React.CSSProperties;
};

export function InventoryPage({ className, style }: InventoryPageProps) {
  const [limit] = useState(50);
  const [offset] = useState(0);
  
  // Fetch inventory items using the hook
  const { data: inventoryItems, loading, error, refetch } = useInventoryItems({
    limit,
    offset,
    sort: 'name',
    order: 'asc'
  });

  // Handler for updating item quantity
  const handleUpdateQuantity = useCallback(async (itemId: string, newQuantity: number) => {
    try {
      // Implementation would call a mutation to update inventory item quantity
      console.log(`Updating item ${itemId} quantity to ${newQuantity}`);
      // Refetch items after update
      await refetch();
    } catch (err) {
      console.error('Failed to update quantity:', err);
    }
  }, [refetch]);

  // Handler for reordering items
  const handleReorder = useCallback(async (itemId: string) => {
    try {
      // Implementation would call a mutation to reorder inventory item
      console.log(`Reordering item ${itemId}`);
      // Refetch items after reorder
      await refetch();
    } catch (err) {
      console.error('Failed to reorder item:', err);
    }
  }, [refetch]);

  if (loading) {
    return (
      <div className={classNames(styles.inventoryPage, styles.loading, className)} style={style}>
        <div className={styles.loadingIndicator}>Loading inventory data...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className={classNames(styles.inventoryPage, styles.error, className)} style={style}>
        <div className={styles.errorMessage}>
          <h2>Error loading inventory</h2>
          <p>{error.message || 'An unknown error occurred'}</p>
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

  return (
    <div className={classNames(styles.inventoryPage, className)} style={style}>
      <header className={styles.header}>
        <h1 className={styles.title}>Inventory Management</h1>
        <div className={styles.actions}>
          <button className={styles.refreshButton} onClick={() => refetch()}>
            Refresh
          </button>
        </div>
      </header>

      <div className={styles.content}>
        {inventoryItems && inventoryItems.length > 0 ? (
          <InventoryList 
            items={inventoryItems}
            onUpdateQuantity={handleUpdateQuantity}
            onReorder={handleReorder}
            className={styles.inventoryList}
          />
        ) : (
          <div className={styles.emptyState}>
            <p>No inventory items found</p>
          </div>
        )}
      </div>
    </div>
  );
}