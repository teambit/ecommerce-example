import type { SlotRegistry } from '@bitdev/harmony.harmony';

export interface CartProductProvider {
  /**
   * name of the cart product provider.
   */
  name: string;

  /**
   * Retrieves cart product information for the given product IDs.
   * @param productIds An array of product IDs.
   * @returns The cart product information.
   */
  getProducts: (productIds: string[]) => CartProduct[];
}

export type CartProduct = {
  /**
   * The ID of the product.
   */
  id: string;
  /**
   * The name of the product.
   */
  name: string;
  /**
   * The price of the product.
   */
  price: number;
  /**
   * The image URL of the product.
   */
  imageUrl: string;
}

export type CartProductProviderSlot = SlotRegistry<CartProductProvider[]>;