import { PlainCartItem } from './cart-item-type.js';

/**
 * CartItem entity class representing an item in a shopping cart
 */
export class CartItem {
  constructor(
    /**
     * Unique identifier for the cart item
     */
    readonly id: string,
    
    /**
     * ID of the product associated with this cart item
     */
    readonly productId: string,
    
    /**
     * Quantity of the product in the cart
     */
    readonly quantity: number,
    
    /**
     * Price per unit of the product
     */
    readonly price: number
  ) {}

  /**
   * Calculate the total price for this cart item
   */
  get total(): number {
    return this.price * this.quantity;
  }

  /**
   * Serialize a CartItem instance into a plain object
   */
  toObject(): PlainCartItem {
    return {
      id: this.id,
      productId: this.productId,
      quantity: this.quantity,
      price: this.price
    };
  }

  /**
   * Create a CartItem instance from a plain object
   */
  static from(plainCartItem: PlainCartItem): CartItem {
    return new CartItem(
      plainCartItem.id,
      plainCartItem.productId,
      plainCartItem.quantity,
      plainCartItem.price
    );
  }
}