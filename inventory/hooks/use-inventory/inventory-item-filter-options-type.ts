/**
 * Options for filtering inventory items
 */
export type InventoryItemFilterOptions = {
  /**
   * Filter by name (partial match)
   */
  name?: string;
  
  /**
   * Filter by minimum price
   */
  minPrice?: number;
  
  /**
   * Filter by maximum price
   */
  maxPrice?: number;
  
  /**
   * Filter by minimum stock level
   */
  minStock?: number;
  
  /**
   * Filter by maximum stock level
   */
  maxStock?: number;
  
  /**
   * Filter by supplier ID
   */
  supplierId?: string;
  
  /**
   * Filter by location
   */
  location?: string;
  
  /**
   * Include only items that need reordering
   */
  needsReorder?: boolean;
};