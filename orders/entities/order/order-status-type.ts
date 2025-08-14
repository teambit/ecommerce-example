/**
 * Enum representing the possible statuses of an order
 */
export enum OrderStatus {
  /**
   * Order has been created but not yet processed
   */
  PENDING = 'PENDING',
  
  /**
   * Order has been processed and payment confirmed
   */
  CONFIRMED = 'CONFIRMED',
  
  /**
   * Order is being prepared for shipping
   */
  PROCESSING = 'PROCESSING',
  
  /**
   * Order has been shipped
   */
  SHIPPED = 'SHIPPED',
  
  /**
   * Order has been delivered to the customer
   */
  DELIVERED = 'DELIVERED',
  
  /**
   * Order has been cancelled
   */
  CANCELLED = 'CANCELLED',
  
  /**
   * Order has been returned by the customer
   */
  RETURNED = 'RETURNED'
}