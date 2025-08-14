/**
 * Type definition for the create inventory item form
 */
export type CreateInventoryItemFormType = {
  /**
   * Product ID associated with the inventory item
   */
  productId: string;
  
  /**
   * Name of the inventory item
   */
  name: string;
  
  /**
   * Description of the inventory item
   */
  description: string;
  
  /**
   * Price of the inventory item
   */
  price: number;
  
  /**
   * Current quantity in stock
   */
  stockLevel: number;
  
  /**
   * Storage location of the inventory item
   */
  location: string;
  
  /**
   * Minimum quantity threshold for reordering
   */
  reorderLevel: number;
  
  /**
   * ID of the supplier for this inventory item
   */
  supplierId: string;
};