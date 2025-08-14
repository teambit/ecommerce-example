/**
 * Represents a plain object structure of a cart item
 */
export type PlainCartItem = {
  /**
   * Unique identifier for the cart item
   */
  id: string;

  /**
   * ID of the product associated with this cart item
   */
  productId: string;
  
  /**
   * Quantity of the product in the cart
   */
  quantity: number;
  
  /**
   * Price per unit of the product
   */
  price: number;
};