/**
 * Options for pagination and filtering when listing orders
 */
export type ListOrdersOptionsType = {
  /**
   * Maximum number of orders to return in a single request
   */
  limit?: number;
  
  /**
   * Number of orders to skip for pagination
   */
  offset?: number;
  
  /**
   * Filter orders by their status (e.g., "PENDING", "SHIPPED")
   */
  status?: string;
};