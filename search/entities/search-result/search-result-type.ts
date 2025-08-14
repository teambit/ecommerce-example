export type PlainSearchResult = {
  /**
   * Unique identifier of the search result.
   */
  id: string;

  /**
   * Product information related to the search result.
   */
  product?: {
    /**
     * Product ID.
     */
    id: string;
    
    /**
     * Product name.
     */
    name: string;
    
    /**
     * Product price.
     */
    price: number;
    
    /**
     * URL to the product image.
     */
    imageUrl?: string;
  };

  /**
   * Category information related to the search result.
   */
  category?: {
    /**
     * Category ID.
     */
    id: string;
    
    /**
     * Category name.
     */
    name: string;
  };

  /**
   * Relevancy score of the search result (0-100).
   */
  relevancyScore: number;

  /**
   * Title of the search result.
   */
  title: string;

  /**
   * Description of the search result.
   */
  description: string;

  /**
   * Type of the search result (e.g., 'product', 'category').
   */
  type: string;
};