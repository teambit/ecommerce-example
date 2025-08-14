import { OrderItem, PlainOrderItem } from "@shop-online/orders.entities.order-item";
import { AddressType } from "./address-type.js";
import { OrderStatus } from "./order-status-type.js";
import { PlainOrderType } from "./plain-order-type.js";

export class Order {
  constructor(
    /**
     * Unique identifier for the order
     */
    readonly id: string,
    
    /**
     * ID of the user who placed the order
     */
    readonly userId: string,
    
    /**
     * Date when the order was placed
     */
    readonly orderDate: string,
    
    /**
     * Address where the order will be shipped
     */
    readonly shippingAddress: AddressType,
    
    /**
     * Address for billing purposes
     */
    readonly billingAddress: AddressType,
    
    /**
     * Total cost of the order
     */
    readonly total: number,
    
    /**
     * Current status of the order
     */
    readonly status: OrderStatus,
    
    /**
     * List of items included in the order
     */
    readonly items: OrderItem[],
    
    /**
     * Date when the order was created
     */
    readonly createdAt: string,
    
    /**
     * Date when the order was last updated
     */
    readonly updatedAt: string
  ) {}

  /**
   * Calculate the total number of items in the order
   */
  get itemCount(): number {
    return this.items.reduce((count, item) => count + item.quantity, 0);
  }

  /**
   * Check if the order is in a finalized state (delivered, cancelled, or returned)
   */
  get isFinalized(): boolean {
    return [
      OrderStatus.DELIVERED,
      OrderStatus.CANCELLED,
      OrderStatus.RETURNED
    ].includes(this.status);
  }

  /**
   * Serialize an Order into a plain object
   */
  toObject(): PlainOrderType {
    return {
      id: this.id,
      userId: this.userId,
      orderDate: this.orderDate,
      shippingAddress: this.shippingAddress,
      billingAddress: this.billingAddress,
      total: this.total,
      status: this.status,
      items: this.items.map(item => item.toObject()),
      createdAt: this.createdAt,
      updatedAt: this.updatedAt
    };
  }

  /**
   * Create an Order from a plain object
   */
  static from(plainOrder: PlainOrderType): Order {
    return new Order(
      plainOrder.id,
      plainOrder.userId,
      plainOrder.orderDate,
      plainOrder.shippingAddress,
      plainOrder.billingAddress,
      plainOrder.total,
      plainOrder.status,
      plainOrder.items.map(item => OrderItem.from(item)),
      plainOrder.createdAt,
      plainOrder.updatedAt
    );
  }
}

export type { PlainOrderType } from './plain-order-type.js';
export { OrderStatus } from './order-status-type.js';
export type { AddressType } from './address-type.js';