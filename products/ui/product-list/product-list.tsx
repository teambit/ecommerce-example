import { useEffect } from 'react';
import classNames from 'classnames';
import { Flex } from '@shop-online/design.layouts.flex';
import { ProductCard } from '@shop-online/products.ui.product-card';
import { Product } from '@shop-online/products.entities.product';
import { useListProducts } from '@shop-online/products.hooks.use-products';
import styles from './product-list.module.scss';

export type ProductListProps = {
  /**
   * Products to display in the grid
   */
  products?: Product[];

  /**
   * Number of columns to display in the grid
   * @default 3
   */
  columns?: number;

  /**
   * Maximum number of products to fetch if products are not provided
   * @default 12
   */
  limit?: number;

  /**
   * Optional filter string for searching products
   */
  filter?: string;

  /**
   * Optional category ID to filter products
   */
  categoryId?: string;

  /**
   * Optional click handler for a product
   */
  onProductClick?: (product: Product) => void;

  /**
   * Optional handler for adding product to cart
   */
  onAddToCart?: (product: Product) => void;

  /**
   * Optional loading state override
   */
  loading?: boolean;

  /**
   * Optional error message override
   */
  error?: string;

  /**
   * Optional class name for custom styling
   */
  className?: string;

  /**
   * Optional inline styles
   */
  style?: React.CSSProperties;
};

export function ProductList({
  products: externalProducts,
  columns = 3,
  limit = 12,
  filter,
  categoryId,
  onProductClick,
  onAddToCart,
  loading: externalLoading,
  error: externalError,
  className,
  style
}: ProductListProps) {
  const { 
    products: fetchedProducts, 
    loading: internalLoading, 
    error: internalError 
  } = useListProducts({
    limit,
    filter,
    sortBy: 'name',
    sortDirection: 'asc',
    ...(externalProducts ? { mockData: externalProducts } : {}),
  });

  const products = externalProducts || fetchedProducts;
  const loading = externalLoading !== undefined ? externalLoading : internalLoading;
  const error = externalError || (internalError ? String(internalError) : undefined);

  const handleProductClick = (product: Product) => {
    if (onProductClick) {
      onProductClick(product);
    }
  };

  return (
    <div className={classNames(styles.container, className)} style={style}>
      {loading && (
        <div className={styles.loaderContainer}>
          <div className={styles.loader}></div>
          <p>Loading products...</p>
        </div>
      )}

      {error && !loading && (
        <div className={styles.error}>
          <p>Error loading products: {error}</p>
        </div>
      )}

      {!loading && !error && products?.length === 0 && (
        <div className={styles.emptyState}>
          <p>No products found. Try adjusting your filters.</p>
        </div>
      )}

      {!loading && !error && products && products.length > 0 && (
        <Flex className={styles.grid} wrap="wrap" gap="var(--spacing-default)">
          {products.map((product) => (
            <div key={product.id} className={styles.productItem}>
              <ProductCard
                product={product}
                onClick={() => handleProductClick(product)}
                onAddToCart={onAddToCart}
              />
            </div>
          ))}
        </Flex>
      )}
    </div>
  );
}