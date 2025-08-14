import React from 'react';
import { useListProducts } from '@shop-online/products.hooks.use-products';
import { CategoryNavigation } from '@shop-online/products.ui.category-navigation';
import { ProductList } from '@shop-online/products.ui.product-list';
import { PlainProduct } from '@shop-online/products.entities.product';
import { Link } from 'react-router-dom';
import classNames from 'classnames';
import styles from './related-products.module.scss';

export type RelatedProductsProps = {
  /**
   * The product to find related products for
   */
  product?: PlainProduct;
  
  /**
   * Number of related products to display
   * @default 4
   */
  limit?: number;
  
  /**
   * Title for the related products section
   * @default 'Related Products'
   */
  title?: string;
  
  /**
   * Number of columns to display in the grid
   * @default 4
   */
  columns?: number;
  
  /**
   * Show the "View All" link
   * @default true
   */
  showViewAll?: boolean;
  
  /**
   * Text for the view all link
   * @default 'View All Products'
   */
  viewAllText?: string;
  
  /**
   * Handler for when a product is clicked
   */
  onProductClick?: (product: PlainProduct) => void;
  
  /**
   * Handler for when a product is added to cart
   */
  onAddToCart?: (product: PlainProduct) => void;
  
  /**
   * Additional class name
   */
  className?: string;
  
  /**
   * Additional inline styles
   */
  style?: React.CSSProperties;
};

/**
 * RelatedProducts component displays a collection of products related to the current product
 * Relationships are determined by matching category or other attributes
 */
export function RelatedProducts({
  product,
  limit = 4,
  title = 'Related Products',
  columns = 4,
  showViewAll = true,
  viewAllText = 'View All Products',
  onProductClick,
  onAddToCart,
  className,
  style
}: RelatedProductsProps) {
  // If we have a product, find other products in the same category
  const { products, loading, error } = useListProducts({
    limit,
    filter: product?.categoryId ? `categoryId:${product.categoryId}` : undefined
  });
  
  // Filter out the current product from the list if it exists
  const filteredProducts = products?.filter(item => item.id !== product?.id);

  return (
    <section className={classNames(styles.relatedProducts, className)} style={style}>
      <div className={styles.header}>
        <h2 className={styles.title}>{title}</h2>
        {showViewAll && (
          <Link to="/products" className={styles.viewAll}>
            {viewAllText}
          </Link>
        )}
      </div>
      
      {error ? (
        <div className={styles.error}>Unable to load related products</div>
      ) : (
        <ProductList
          products={filteredProducts}
          columns={columns}
          limit={limit}
          loading={loading}
          onProductClick={onProductClick}
          onAddToCart={onAddToCart}
          className={styles.productList}
        />
      )}
    </section>
  );
}