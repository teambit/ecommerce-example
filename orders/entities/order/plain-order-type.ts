import { PlainOrderItem } from "@shop-online/orders.entities.order-item";
import { AddressType } from "./address-type.js";
import { OrderStatus } from "./order-status-type.js";

/**
 * Plain object representation of an Order
 */
export type PlainOrderType = {
  /**
   * Unique identifier for the order
   */
  id: string;
  
  /**
   * ID of the user who placed the order
   */
  userId: string;
  
  /**
   * Date when the order was placed
   */
  orderDate: string;
  
  /**
   * Address where the order will be shipped
   */
  shippingAddress: AddressType;
  
  /**
   * Address for billing purposes
   */
  billingAddress: AddressType;
  
  /**
   * Total cost of the order
   */
  total: number;
  
  /**
   * Current status of the order
   */
  status: OrderStatus;
  
  /**
   * List of items included in the order
   */
  items: PlainOrderItem[];
  
  /**
   * Date when the order was created
   */
  createdAt: string;
  
  /**
   * Date when the order was last updated
   */
  updatedAt: string;
}