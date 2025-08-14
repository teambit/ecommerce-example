import { Order } from '@shop-online/orders.entities.order';

export type OrderListProps = {
  /**
   * The list of orders to display
   */
  orders: Order[];
  
  /**
   * The number of columns to display in the grid
   * @default 3
   */
  columns?: number;
  
  /**
   * Optional click handler for when an order is clicked
   */
  onOrderClick?: (orderId: string) => void;
  
  /**
   * Optional URL pattern for order details page
   * Will be used if onOrderClick is not provided
   * The pattern should contain {id} placeholder that will be replaced with the order ID
   * Example: "/orders/{id}"
   */
  detailsUrlPattern?: string;
  
  /**
   * Additional class name for custom styling
   */
  className?: string;
  
  /**
   * Additional inline styles
   */
  style?: React.CSSProperties;
};