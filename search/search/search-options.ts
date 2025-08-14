export type SearchOptions = {
  /**
   * The search query.
   */
  query: string;
  /**
   * The maximum number of results to return.
   */
  limit?: number;
  /**
   * The offset to start the search from.
   */
  offset?: number;
  /**
   * The type of search to perform.
   */
  searchType?: string;
};