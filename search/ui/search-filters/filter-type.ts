/**
 * Represents the combination of all active filters
 */
export type Filter = {
  /**
   * Selected category filter value
   */
  category: string;
  
  /**
   * Selected price range filter value
   */
  priceRange: string;
  
  /**
   * Selected size filter value
   */
  size: string;
};