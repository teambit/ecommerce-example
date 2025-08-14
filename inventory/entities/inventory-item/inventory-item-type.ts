/**
 * Plain representation of an inventory item
 */
export type PlainInventoryItem = {
  /**
   * Unique identifier for the inventory item
   */
  id: string;

  /**
   * Product ID associated with this inventory item
   */
  productId: string;

  /**
   * Name of the inventory item
   */
  name: string;

  /**
   * Description of the inventory item
   */
  description?: string;

  /**
   * Price of the inventory item
   */
  price: number;

  /**
   * Current stock level of the item
   */
  stockLevel: number;

  /**
   * Location where the item is stored
   */
  location: string;

  /**
   * Level at which the item should be reordered
   */
  reorderLevel: number;

  /**
   * ID of the supplier for this inventory item
   */
  supplierId?: string;
}