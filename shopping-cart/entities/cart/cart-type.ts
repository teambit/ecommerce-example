/**
 * Represents a plain object structure of a shopping cart
 */
export type PlainCart = {
  /**
   * Unique identifier for the cart
   */
  id: string;
  
  /**
   * Array of cart items in the cart
   */
  items: Array<import('@shop-online/shopping-cart.entities.cart-item').PlainCartItem>;
  
  /**
   * Timestamp when the cart was created
   */
  createdAt: string;
  
  /**
   * Timestamp when the cart was last updated
   */
  updatedAt: string;
};