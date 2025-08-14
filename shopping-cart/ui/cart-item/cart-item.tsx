// @ts-nocheck
/* eslint-disable no-restricted-globals */
import React from 'react';
import { Flex } from '@shop-online/design.layouts.flex';
import { Image } from '@shop-online/design.content.image';
import { TextInput } from '@shop-online/design.inputs.text-input';
import { Heading } from '@shop-online/design.typography.heading';
import { CartItem as CartItemEntity } from '@shop-online/shopping-cart.entities.cart-item';
import classNames from 'classnames';
import styles from './cart-item.module.scss';
import { CartProductType } from './cart-product-type.js';

export type CartItemProps = {
  /**
   * The cart item data
   */
  item: CartItemEntity;
  /**
   * Product details associated with this cart item
   */
  product: CartProductType;
  /**
   * Handler for when the item quantity changes
   */
  onChange?: (quantity: number) => void;
  /**
   * Handler for when the item is deleted
   */
  onDelete?: () => void;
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
 * CartItem component displays a product in the shopping cart with controls to update quantity or remove
 */
export function CartItem({ 
  item, 
  product, 
  onChange, 
  onDelete, 
  className, 
  style 
}: CartItemProps): React.JSX.Element {
  const handleQuantityChange = (value: string) => {
    const newQuantity = parseInt(value, 10);
    if (!isNaN(newQuantity) && newQuantity > 0 && onChange) {
      onChange(newQuantity);
    }
  };

  const handleDelete = () => {
    if (onDelete) {
      onDelete();
    }
  };

  return (
    <div className={classNames(styles.cartItem, className)} style={style}>
      <Flex className={styles.container} gap="var(--spacing-medium)" alignItems="center">
        <div className={styles.imageContainer}>
          <Image 
            src={product.thumbnail} 
            alt={product.name} 
            className={styles.image}
            objectFit="cover"
          />
        </div>
        
        <div className={styles.content}>
          <Heading level={3} className={styles.productName}>{product.name}</Heading>
          <div className={styles.price}>${product.price.toFixed(2)}</div>
        </div>
        
        <div className={styles.actions}>
          <TextInput
            type="number"
            value={item.quantity.toString()}
            onChange={handleQuantityChange}
            className={styles.quantityInput}
            min={1}
          />
          <button 
            className={styles.removeButton} 
            onClick={handleDelete}
            aria-label="Remove item"
          >
            Remove
          </button>
        </div>
      </Flex>
    </div>
  );
}