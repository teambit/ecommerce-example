/* eslint-disable react/no-unescaped-entities */
import React from 'react';
import { PageLayout } from '@shop-online/design.layouts.page-layout';
import { Button } from '@shop-online/design.actions.button';
import { useCart } from '@shop-online/shopping-cart.hooks.use-cart';
import { CartItem } from '@shop-online/shopping-cart.ui.cart-item';
import classNames from 'classnames';
import styles from './shopping-cart-page.module.scss';

/**
 * Shopping Cart Page component that displays cart contents with
 * actions for updating quantity, removing items, and proceeding to checkout.
 * @returns React component
 */
export function ShoppingCartPage() {
  const { cart, loading, error, updateItem, removeItem, clearCart } = useCart();

  /**
   * Handles updating the quantity of a cart item
   * @param itemId - The ID of the cart item
   * @param quantity - The new quantity
   */
  const handleQuantityChange = (itemId: string, quantity: number) => {
    updateItem(itemId, quantity);
  };

  /**
   * Handles removing an item from the cart
   * @param itemId - The ID of the cart item
   */
  const handleRemoveItem = (itemId: string) => {
    removeItem(itemId);
  };

  /**
   * Handles proceeding to checkout
   */
  const handleCheckout = () => {
    // This would typically navigate to the checkout page
    console.log('Proceeding to checkout with items:', cart.items);
  };

  /**
   * Generates a mock product object for a cart item
   * @param cartItem - The cart item
   * @returns A product object with the necessary data
   */
  const getProductForCartItem = (cartItem: any) => {
    return {
      id: cartItem.productId,
      name: `Product ${cartItem.productId.substring(0, 8)}`,
      thumbnail: `https://picsum.photos/seed/${cartItem.productId}/200/200`,
      price: cartItem.price || 0
    };
  };

  if (loading) {
    return (
      <PageLayout title="Shopping Cart">
        <div className={styles.loadingContainer}>
          <div className={styles.loadingSpinner} />
          <p>Loading your shopping cart...</p>
        </div>
      </PageLayout>
    );
  }

  if (error) {
    return (
      <PageLayout title="Shopping Cart">
        <div className={styles.errorContainer}>
          <p>Sorry, we couldn't load your shopping cart. Please try again later.</p>
          <p className={styles.errorMessage}>{error.message}</p>
        </div>
      </PageLayout>
    );
  }

  const hasItems = cart && cart.items && cart.items.length > 0;

  return (
    <PageLayout title="Shopping Cart">
      <div className={styles.container}>
        <div className={styles.header}>
          <h1>Your Shopping Cart</h1>
          {hasItems && (
            <Button 
              appearance="tertiary" 
              onClick={() => clearCart()}
              className={styles.clearButton}
            >
              Clear Cart
            </Button>
          )}
        </div>

        {!hasItems ? (
          <div className={styles.emptyCart}>
            <div className={styles.emptyCartIcon} />
            <h2>Your cart is empty</h2>
            <p>Looks like you haven't added any products to your cart yet.</p>
            <Button 
              appearance="primary" 
              href="/products"
              className={styles.shopButton}
            >
              Browse Products
            </Button>
          </div>
        ) : (
          <div className={styles.cartContent}>
            <div className={styles.cartItems}>
              {cart.items.map((item: any) => (
                <CartItem
                  key={item.id}
                  item={item}
                  product={getProductForCartItem(item)}
                  onChange={(quantity) => handleQuantityChange(item.id, quantity)}
                  onDelete={() => handleRemoveItem(item.id)}
                  className={styles.cartItem}
                />
              ))}
            </div>
            
            <div className={styles.cartSummary}>
              <h2>Order Summary</h2>
              
              <div className={styles.summaryDetails}>
                <div className={styles.summaryRow}>
                  <span>Subtotal</span>
                  <span>${cart.total.toFixed(2)}</span>
                </div>
                <div className={styles.summaryRow}>
                  <span>Shipping</span>
                  <span>Calculated at checkout</span>
                </div>
                <div className={styles.summaryRow}>
                  <span>Taxes</span>
                  <span>Calculated at checkout</span>
                </div>
                <div className={classNames(styles.summaryRow, styles.totalRow)}>
                  <span>Total</span>
                  <span>${cart.total.toFixed(2)}</span>
                </div>
              </div>
              
              <Button 
                appearance="primary" 
                onClick={handleCheckout}
                className={styles.checkoutButton}
              >
                Proceed to Checkout
              </Button>
              
              <p className={styles.secureCheckout}>
                Secure Checkout &bull; Fast Shipping &bull; Easy Returns
              </p>
            </div>
          </div>
        )}
      </div>
    </PageLayout>
  );
}