import { AddressType } from '@shop-online/orders.entities.order';

export type AddressFormData = {
  /**
   * Shipping address information
   */
  shippingAddress: AddressType;
  
  /**
   * Billing address information
   */
  billingAddress: AddressType;
  
  /**
   * Whether to use the same address for billing
   */
  useSameForBilling: boolean;
};