import { useState, useEffect } from 'react';
import classNames from 'classnames';
import { CategoryNavigation } from '@shop-online/products.ui.category-navigation';
import { ProductList } from '@shop-online/products.ui.product-list';
import { useListProducts } from '@shop-online/products.hooks.use-products';
import { Link } from '@shop-online/design.navigation.link';
import { Product, PlainProduct } from '@shop-online/products.entities.product';
import styles from './recommended-products-panel.module.scss';

/**
 * Props for the RecommendedProductsPanel component
 */
export type RecommendedProductsPanelProps = {
  /**
   * Title for the recommended products panel
   */
  title?: string;
  
  /**
   * Number of products to display
   * @default 4
   */
  limit?: number;
  
  /**
   * Number of columns to display products in
   * @default 4
   */
  columns?: number;
  
  /**
   * Custom categories to display in the navigation
   * If not provided, categories will be fetched from the API
   */
  categories?: PlainProduct[];
  
  /**
   * Handler for when a product is clicked
   */
  onProductClick?: (product: Product) => void;
  
  /**
   * Handler for when a product is added to cart
   */
  onAddToCart?: (product: Product) => void;
  
  /**
   * Base path for product links
   * @default '/products'
   */
  basePath?: string;
  
  /**
   * Additional class name for custom styling
   */
  className?: string;
  
  /**
   * Additional inline styles
   */
  style?: React.CSSProperties;
};

/**
 * A dashboard panel that displays recommended products based on user's browsing or purchase history
 * with category filtering capability.
 */
export function RecommendedProductsPanel({
  title = 'Recommended For You',
  limit = 4,
  columns = 4,
  categories = [],
  onProductClick,
  onAddToCart,
  basePath = '/products',
  className,
  style
}: RecommendedProductsPanelProps) {
  const [activeCategoryId, setActiveCategoryId] = useState<string>('');
  
  // Fetch recommended products
  const { 
    products, 
    loading, 
    error 
  } = useListProducts({ 
    options: {
      limit,
      categoryId: activeCategoryId,
    }
  });

  // Handler for category selection
  const handleCategoryClick = (category: PlainProduct) => {
    setActiveCategoryId(category.id);
  };

  return (
    <div className={classNames(styles.container, className)} style={style}>
      <div className={styles.header}>
        <h2 className={styles.title}>{title}</h2>
        <Link href={basePath} className={styles.viewAllLink}>
          View All
        </Link>
      </div>
      
      {categories && categories.length > 0 && (
        <div className={styles.categoryNavigation}>
          <CategoryNavigation
            categories={categories}
            activeCategoryId={activeCategoryId}
            onCategoryClick={handleCategoryClick}
            basePath={basePath}
            className={styles.navigationWrapper}
          />
        </div>
      )}
      
      <div className={styles.productList}>
        <ProductList
          products={products}
          columns={columns}
          limit={limit}
          categoryId={activeCategoryId}
          onProductClick={onProductClick}
          onAddToCart={onAddToCart}
          loading={loading}
          error={error ? error.message : undefined}
          className={styles.productsWrapper}
        />
      </div>
    </div>
  );
}