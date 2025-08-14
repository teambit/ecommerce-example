import React from 'react';
import classNames from 'classnames';
import styles from './price.module.scss';

export type PriceProps = {
  /**
   * The price value to display
   */
  price: number;
  /**
   * The currency code (e.g., 'USD', 'EUR', 'GBP')
   */
  currency?: string;
  /**
   * Whether to show the currency symbol
   */
  showCurrencySymbol?: boolean;
  /**
   * Whether to display the price in a discount style
   */
  isDiscounted?: boolean;
  /**
   * Optional original price to show strikethrough for discounts
   */
  originalPrice?: number;
  /**
   * Optional class name for custom styling
   */
  className?: string;
  /**
   * Optional inline styles
   */
  style?: React.CSSProperties;
};

/**
 * Price component that displays a product's price with the appropriate currency symbol and formatting
 */
export function Price({
  price,
  currency = 'USD',
  showCurrencySymbol = true,
  isDiscounted = false,
  originalPrice,
  className,
  style,
}: PriceProps) {
  const formatPrice = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency,
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
      currencyDisplay: showCurrencySymbol ? 'symbol' : 'code',
    }).format(value);
  };

  const formattedPrice = formatPrice(price);

  return (
    <div 
      className={classNames(
        styles.priceContainer,
        isDiscounted && styles.discounted,
        className
      )}
      style={style}
    >
      {originalPrice && originalPrice > price && (
        <span className={styles.originalPrice}>
          {formatPrice(originalPrice)}
        </span>
      )}
      <span className={styles.price}>
        {formattedPrice}
      </span>
    </div>
  );
}