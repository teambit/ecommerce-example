import React from 'react';
import { SearchResult } from '@shop-online/search.entities.search-result';
import classNames from 'classnames';
import styles from './search-result-card.module.scss';

export type SearchResultCardProps = {
  /**
   * The search result to display
   */
  result: SearchResult;
  
  /**
   * Callback when the card is clicked
   */
  onClick?: () => void;
  
  /**
   * Custom class name for styling
   */
  className?: string;
  
  /**
   * Custom inline styles
   */
  style?: React.CSSProperties;
};

export function SearchResultCard({
  result,
  onClick,
  className,
  style,
}: SearchResultCardProps) {
  const hasProduct = result.product !== undefined;
  const hasCategory = result.category !== undefined;
  
  return (
    <div 
      className={classNames(styles.card, className)} 
      style={style}
      onClick={onClick}
      role="button"
      tabIndex={0}
    >
      {hasProduct && result.product?.imageUrl && (
        <div className={styles.imageContainer}>
          <img 
            src={result.product.imageUrl} 
            alt={result.product.name} 
            className={styles.image}
          />
        </div>
      )}
      
      <div className={styles.content}>
        <div className={styles.header}>
          <h3 className={styles.title}>{result.title}</h3>
          {hasCategory && (
            <span className={styles.category}>{result.category?.name}</span>
          )}
        </div>
        
        <p className={styles.description}>{result.description}</p>
        
        <div className={styles.footer}>
          {hasProduct && (
            <span className={styles.price}>
              ${result.product?.price.toFixed(2)}
            </span>
          )}
          <span className={styles.type}>{result.type}</span>
        </div>
      </div>
    </div>
  );
}