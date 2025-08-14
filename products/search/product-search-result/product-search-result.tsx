import React from 'react';
import { Link } from 'react-router-dom';
import { Product } from '@shop-online/products.entities.product';
import { ProductCard } from '@shop-online/products.ui.product-card';
import classNames from 'classnames';
import styles from './product-search-result.module.scss';

export type ProductSearchResultProps = {
  /**
   * The product to display in the search result
   */
  product: Product;
  
  /**
   * Optional class name for custom styling
   */
  className?: string;
  
  /**
   * Optional handler for clicking on the search result
   */
  onClick?: () => void;
};

export function ProductSearchResult({ 
  product, 
  className, 
  onClick 
}: ProductSearchResultProps) {
  return (
    <div className={classNames(styles.searchResult, className)}>
      <Link 
        to={`/products/${product.id}`} 
        className={styles.searchLink}
        onClick={onClick}
      >
        <ProductCard 
          product={product}
          className={styles.productCard}
          onClick={onClick}
        />
      </Link>
    </div>
  );
}