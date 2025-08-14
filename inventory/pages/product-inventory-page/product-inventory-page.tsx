import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import classNames from 'classnames';
import { Product } from '@shop-online/products.entities.product';
import { useInventoryItems, useAdjustStockLevel } from '@shop-online/inventory.hooks.use-inventory';
import { InventoryList } from '@shop-online/inventory.ui.inventory-list';
import styles from './product-inventory-page.module.scss';

/**
 * Props for the ProductInventoryPage component
 */
export type ProductInventoryPageProps = {
  /**
   * The product ID to display inventory for. If not provided, it will be taken from the URL params.
   */
  productId?: string;
  /**
   * Custom class name
   */
  className?: string;
  /**
   * Custom inline styles
   */
  style?: React.CSSProperties;
};

/**
 * A page component that displays inventory information for a specific product.
 * Allows viewing and updating inventory quantities.
 */
export function ProductInventoryPage({
  productId: propProductId,
  className,
  style
}: ProductInventoryPageProps) {
  const params = useParams<{ productId: string }>();
  const productId = propProductId || params.productId;
  
  const [product, setProduct] = useState<Product | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Fetch inventory items for the specific product
  const { 
    data: inventoryItems, 
    loading: inventoryLoading, 
    error: inventoryError,
    refetch 
  } = useInventoryItems({
    filter: `productId=${productId}`,
    limit: 100
  });

  // Hook for adjusting stock levels
  const { 
    adjustStockLevel, 
    loading: adjustingStock 
  } = useAdjustStockLevel();

  useEffect(() => {
    // In a real implementation, you would fetch the product details
    // This is simplified for demo purposes
    if (productId && !product) {
      try {
        // Create a sample product for display
        setProduct(new Product(
          productId,
          "Sample Product",
          "This is a sample product description",
          99.99,
          "https://example.com/sample-product.jpg",
          "category123"
        ));
      } catch (err) {
        setError("Failed to load product details");
      }
    }
  }, [productId, product]);

  /**
   * Handler for updating inventory quantity
   */
  const handleUpdateQuantity = async (itemId: string, newQuantity: number) => {
    if (!itemId) return;
    
    try {
      const currentItem = inventoryItems.find(item => item.id === itemId);
      if (!currentItem) return;
      
      const quantityChange = newQuantity - currentItem.stockLevel;
      
      await adjustStockLevel({
        id: itemId,
        quantity: quantityChange
      });
      
      refetch();
    } catch (err) {
      setError("Failed to update inventory quantity");
    }
  };

  /**
   * Handler for requesting product reorder
   */
  const handleReorder = async (itemId: string) => {
    // Implementation would depend on business logic
    alert(`Reorder request initiated for item: ${itemId}`);
  };

  if (error) {
    return (
      <div className={classNames(styles.errorContainer, className)} style={style}>
        <h2 className={styles.errorTitle}>Error</h2>
        <p className={styles.errorMessage}>{error}</p>
      </div>
    );
  }

  if (!productId) {
    return (
      <div className={classNames(styles.errorContainer, className)} style={style}>
        <h2 className={styles.errorTitle}>Product Not Found</h2>
        <p className={styles.errorMessage}>No product ID was provided.</p>
      </div>
    );
  }

  return (
    <div className={classNames(styles.productInventoryPage, className)} style={style}>
      <header className={styles.header}>
        <h1 className={styles.title}>
          Product Inventory: {product ? product.name : 'Loading...'}
        </h1>
        {product && (
          <div className={styles.productInfo}>
            <div className={styles.productDetails}>
              <p className={styles.productDescription}>{product.description}</p>
              <p className={styles.productPrice}>${product.price.toFixed(2)}</p>
            </div>
            {product.imageUrl && (
              <div className={styles.imageContainer}>
                <img src={product.imageUrl} alt={product.name} className={styles.productImage} />
              </div>
            )}
          </div>
        )}
      </header>

      <div className={styles.inventoryContainer}>
        <h2 className={styles.sectionTitle}>Inventory Items</h2>
        
        {inventoryLoading ? (
          <div className={styles.loadingContainer}>
            <p className={styles.loadingText}>Loading inventory data...</p>
          </div>
        ) : inventoryError ? (
          <div className={styles.errorContainer}>
            <p className={styles.errorMessage}>
              Error loading inventory: {inventoryError.message}
            </p>
          </div>
        ) : inventoryItems.length === 0 ? (
          <div className={styles.emptyState}>
            <p className={styles.emptyMessage}>
              No inventory items found for this product.
            </p>
          </div>
        ) : (
          <InventoryList 
            items={inventoryItems}
            onUpdateQuantity={handleUpdateQuantity}
            onReorder={handleReorder}
            className={styles.inventoryList}
          />
        )}
      </div>
    </div>
  );
}