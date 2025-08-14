import { Product } from '@shop-online/products.entities.product';

export type PlainOrderItem = {
  /**
   * ID of the product in the order
   */
  productId: string;
  
  /**
   * Quantity of the product ordered
   */
  quantity: number;
  
  /**
   * Price of the individual item at the time of ordering
   */
  price: number;
}

export class OrderItem {
  constructor(
    /**
     * ID of the product in the order
     */
    readonly productId: string,
    
    /**
     * Quantity of the product ordered
     */
    readonly quantity: number,
    
    /**
     * Price of the individual item at the time of ordering
     */
    readonly price: number
  ) {}

  /**
   * Get the total price for this order item (price * quantity)
   */
  get total(): number {
    return this.price * this.quantity;
  }

  /**
   * Serialize an OrderItem into a plain object
   */
  toObject(): PlainOrderItem {
    return {
      productId: this.productId,
      quantity: this.quantity,
      price: this.price
    };
  }

  /**
   * Create an OrderItem from a plain object
   */
  static from(plainOrderItem: PlainOrderItem): OrderItem {
    return new OrderItem(
      plainOrderItem.productId,
      plainOrderItem.quantity,
      plainOrderItem.price
    );
  }

  /**
   * Create an OrderItem from a Product and quantity
   */
  static fromProduct(product: Product, quantity: number): OrderItem {
    return new OrderItem(
      product.id,
      quantity,
      product.price
    );
  }
}