/**
 * Options for creating a new order
 */
export type CreateOrderOptionsType = {
  /**
   * Items to include in the order
   */
  items: Array<{
    /**
     * Unique identifier of the product
     */
    productId: string;
    
    /**
     * Quantity of the product to order
     */
    quantity: number;
    
    /**
     * Price of the product at the time of order
     */
    price: number;
  }>;
  
  /**
   * Total amount of the order
   */
  total?: number;
};