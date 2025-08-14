/**
 * Options for configuring search queries
 */
export type SearchOptions = {
  /**
   * Search query string
   */
  query: string;
  
  /**
   * Maximum number of results to return
   */
  limit?: number;
  
  /**
   * Number of results to skip for pagination
   */
  offset?: number;
  
  /**
   * Optional search type filter
   */
  searchType?: string;
};