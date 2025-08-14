import { PlainInventoryItem } from './inventory-item-type.js';

export class InventoryItem {
  constructor(
    /**
     * Unique identifier for the inventory item
     */
    readonly id: string,

    /**
     * Product ID associated with this inventory item
     */
    readonly productId: string,

    /**
     * Name of the inventory item
     */
    readonly name: string,

    /**
     * Description of the inventory item
     */
    readonly description: string | undefined,

    /**
     * Price of the inventory item
     */
    readonly price: number,

    /**
     * Current stock level of the item
     */
    readonly stockLevel: number,

    /**
     * Location where the item is stored
     */
    readonly location: string,

    /**
     * Level at which the item should be reordered
     */
    readonly reorderLevel: number,

    /**
     * ID of the supplier for this inventory item
     */
    readonly supplierId: string | undefined
  ) {}

  /**
   * Calculate if the item needs to be reordered
   */
  get needsReorder(): boolean {
    return this.stockLevel <= this.reorderLevel;
  }

  /**
   * Serialize an InventoryItem into a plain object
   */
  toObject(): PlainInventoryItem {
    return {
      id: this.id,
      productId: this.productId,
      name: this.name,
      description: this.description,
      price: this.price,
      stockLevel: this.stockLevel,
      location: this.location,
      reorderLevel: this.reorderLevel,
      supplierId: this.supplierId
    };
  }

  /**
   * Create an InventoryItem object from a plain object
   */
  static from(plainInventoryItem: PlainInventoryItem): InventoryItem {
    return new InventoryItem(
      plainInventoryItem.id,
      plainInventoryItem.productId,
      plainInventoryItem.name,
      plainInventoryItem.description,
      plainInventoryItem.price,
      plainInventoryItem.stockLevel,
      plainInventoryItem.location,
      plainInventoryItem.reorderLevel,
      plainInventoryItem.supplierId
    );
  }
}