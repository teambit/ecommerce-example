/**
 * Represents a product in the shopping cart context
 */
export type CartProductType = {
  /**
   * Unique identifier for the product
   */
  id: string;
  
  /**
   * URL for the product thumbnail image
   */
  thumbnail: string;
  
  /**
   * Name of the product
   */
  name: string;
  
  /**
   * Price of the product
   */
  price: number;
}