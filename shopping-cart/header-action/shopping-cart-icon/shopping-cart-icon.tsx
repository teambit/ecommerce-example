import React, { useState } from 'react';
import { Link } from '@shop-online/design.navigation.link';
import { Dropdown } from '@shop-online/design.overlays.dropdown';
import { useCart } from '@shop-online/shopping-cart.hooks.use-cart';
import { CartIcon } from '@shop-online/shopping-cart.icons.cart-icon';
import classNames from 'classnames';
import styles from './shopping-cart-icon.module.scss';

export type ShoppingCartIconProps = {
  /**
   * Additional class name for styling
   */
  className?: string;
  
  /**
   * Custom styles for the component
   */
  style?: React.CSSProperties;
};

/**
 * Shopping cart icon component for the header
 * Shows a dropdown with cart items when clicked
 */
export function ShoppingCartIcon({ className, style }: ShoppingCartIconProps) {
  const [isOpen, setIsOpen] = useState(false);
  const { cart, loading } = useCart();
  
  const itemCount = cart?.items?.length || 0;
  
  const handleClick = () => {
    setIsOpen(!isOpen);
  };

  const cartTrigger = (
    <div className={styles.triggerWrapper} onClick={handleClick}>
      <CartIcon 
        itemCount={itemCount} 
        className={styles.cartIcon} 
        showBadge={true}
      />
    </div>
  );

  return (
    <div className={classNames(styles.container, className)} style={style}>
      <Dropdown 
        trigger={cartTrigger} 
        openPosition="bottom-right"
        contentClassName={styles.dropdownContent}
        // eslint-disable-next-line @typescript-eslint/no-shadow
        onClick={(isOpen) => setIsOpen(isOpen)}
      >
        <div className={styles.cartDropdown}>
          <h3 className={styles.cartTitle}>Your Cart</h3>
          
          {loading ? (
            <div className={styles.loading}>Loading cart...</div>
          ) : itemCount === 0 ? (
            <div className={styles.emptyCart}>
              <p>Your cart is empty</p>
            </div>
          ) : (
            <>
              <ul className={styles.itemList}>
                {cart.items.map((item) => (
                  <li key={item.id} className={styles.cartItem}>
                    <div className={styles.itemDetails}>
                      <span className={styles.itemName}>
                        Product ID: {item.productId}
                      </span>
                      <span className={styles.itemQuantity}>
                        Qty: {item.quantity}
                      </span>
                    </div>
                    <div className={styles.itemPrice}>
                      ${item.price?.toFixed(2) || '0.00'}
                    </div>
                  </li>
                ))}
              </ul>
              
              <div className={styles.cartTotal}>
                <span>Total:</span>
                <span>${cart.total?.toFixed(2) || '0.00'}</span>
              </div>
            </>
          )}
          
          <div className={styles.cartActions}>
            <Link href="/cart" className={styles.viewCartLink}>
              View Cart
            </Link>
          </div>
        </div>
      </Dropdown>
    </div>
  );
}