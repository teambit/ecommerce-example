export type FilterOptions = {
  /**
   * Order status filter
   */
  status: string;
  
  /**
   * Start date for order date range filter (YYYY-MM-DD format)
   */
  startDate: string;
  
  /**
   * End date for order date range filter (YYYY-MM-DD format)
   */
  endDate: string;
  
  /**
   * User ID filter
   */
  userId: string;
};