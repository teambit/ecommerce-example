import { CartItem, PlainCartItem } from '@shop-online/shopping-cart.entities.cart-item';
import { PlainCart } from './cart-type.js';

/**
 * Cart entity class representing a shopping cart
 */
export class Cart {
  constructor(
    /**
     * Unique identifier for the cart
     */
    readonly id: string,
    
    /**
     * Array of cart items in the cart
     */
    readonly items: CartItem[],
    
    /**
     * Timestamp when the cart was created
     */
    readonly createdAt: string,
    
    /**
     * Timestamp when the cart was last updated
     */
    readonly updatedAt: string
  ) {}

  /**
   * Calculate the total price of all items in the cart
   */
  get total(): number {
    return this.items.reduce((sum, item) => sum + item.total, 0);
  }

  /**
   * Serialize a Cart instance into a plain object
   */
  toObject(): PlainCart {
    return {
      id: this.id,
      items: this.items.map(item => item.toObject()),
      createdAt: this.createdAt,
      updatedAt: this.updatedAt
    };
  }

  /**
   * Create a Cart instance from a plain object
   */
  static from(plainCart: PlainCart): Cart {
    return new Cart(
      plainCart.id,
      plainCart.items.map(item => CartItem.from(item)),
      plainCart.createdAt,
      plainCart.updatedAt
    );
  }
}