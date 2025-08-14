import React from 'react';
import classNames from 'classnames';
import { CardVariant, CardHeaderProps, CardFooterProps } from './card-type.js';
import styles from './card.module.scss';

export type CardProps = {
  /**
   * The main content of the card.
   */
  children?: React.ReactNode;
  
  /**
   * Optional title for the card. If provided without a header, it creates a simple header with this title.
   */
  title?: string;
  
  /**
   * Visual style variant of the card.
   * @default 'default'
   */
  variant?: CardVariant;
  
  /**
   * Optional header configuration. If provided, overrides the simple title header.
   */
  header?: CardHeaderProps;
  
  /**
   * Optional footer configuration.
   */
  footer?: CardFooterProps;
  
  /**
   * Optional image URL to display at the top of the card.
   */
  image?: string;
  
  /**
   * Alternative text for the image for accessibility.
   */
  imageAlt?: string;
  
  /**
   * Optional category for the product (used for sports shoes).
   */
  category?: 'running' | 'basketball' | 'training' | 'lifestyle';
  
  /**
   * Optional discount percentage to display on the image.
   */
  discountPercentage?: number;
  
  /**
   * Whether the card is interactive (clickable).
   * @default false
   */
  interactive?: boolean;
  
  /**
   * Additional class name for custom styling.
   */
  className?: string;
  
  /**
   * Callback for when the card is clicked (only active when interactive is true).
   */
  onClick?: () => void;
  
  /**
   * Additional inline styles.
   */
  style?: React.CSSProperties;
};

/**
 * A versatile and visually engaging card component that serves as a flexible 
 * container for various content types, with special adaptations for sports shoes products.
 */
export function Card({
  children,
  title,
  variant = 'default',
  header,
  footer,
  image,
  imageAlt,
  category,
  discountPercentage,
  interactive = false,
  className,
  onClick,
  style
}: CardProps) {
  const handleClick = () => {
    if (interactive && onClick) {
      onClick();
    }
  };

  return (
    <div 
      className={classNames(
        styles.card,
        styles[variant],
        { [styles.interactive]: interactive },
        className
      )}
      onClick={interactive ? handleClick : undefined}
      style={style}
    >
      {image && (
        <div className={styles.cardImageContainer}>
          <img 
            src={image} 
            alt={imageAlt || 'Product image'} 
            className={styles.cardImage} 
          />
          
          {category && (
            <span className={classNames(styles.categoryTag, styles[category])}>
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </span>
          )}
          
          {discountPercentage && discountPercentage > 0 && (
            <span className={styles.discountBadge}>
              -{discountPercentage}%
            </span>
          )}
        </div>
      )}
      
      {/* Render header if provided, or use title to create a simple header */}
      {(header || title) && (
        <div className={classNames(styles.cardHeader, header?.className)}>
          {title && !header && <h3 className={styles.cardTitle}>{title}</h3>}
          {header && (
            <>
              {header.title && <h3 className={styles.cardTitle}>{header.title}</h3>}
              {header.content}
            </>
          )}
        </div>
      )}
      
      <div className={styles.cardContent}>
        {children}
      </div>
      
      {footer && (
        <div className={classNames(styles.cardFooter, footer.className)}>
          {footer.content}
        </div>
      )}
    </div>
  );
}