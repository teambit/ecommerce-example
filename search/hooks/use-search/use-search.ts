import { useQuery, gql } from '@apollo/client';
import { SearchResult } from '@shop-online/search.entities.search-result';

const SEARCH_QUERY = gql`
  query Search($options: SearchOptions) {
    search(options: $options) {
      id
      title
      description
      relevancyScore
      type
      product {
        id
        name
        price
        imageUrl
      }
      category {
        id
        name
      }
    }
  }
`;

/**
 * Options for search query
 */
export type SearchQueryOptions = {
  /**
   * Search query string
   */
  query: string;
  
  /**
   * Maximum number of results to return
   */
  limit?: number;
  
  /**
   * Number of results to skip
   */
  offset?: number;
  
  /**
   * Optional mock data for testing
   */
  mockData?: SearchResult[];
};

/**
 * Search query result
 */
export type SearchQueryResult = {
  /**
   * Array of search results
   */
  results: any;
  
  /**
   * Loading state
   */
  loading: boolean;
  
  /**
   * Error message if search failed
   */
  error?: string;
  
  /**
   * Function to refetch search results
   */
  refetch: () => void;
};

/**
 * Hook for fetching search results
 * 
 * @param options - Search query options
 * @returns Search results, loading state, error and refetch function
 */
export function useSearch(options: SearchQueryOptions): SearchQueryResult {
  const { query, limit, offset, mockData } = options;
  
  const { data, loading, error, refetch } = useQuery(SEARCH_QUERY, {
    variables: {
      options: {
        query,
        limit,
        offset
      }
    },
    skip: !query || !!mockData,
    fetchPolicy: 'network-only'
  });
  
  // If mock data is provided, return it directly
  if (mockData) {
    return {
      results: mockData,
      loading: false,
      error: undefined,
      refetch: () => {}
    };
  }
  
  // Transform the server response to SearchResult objects
  const searchResults = data?.search 
    ? data.search.map((result: any) => SearchResult.from(result))
    : [];
  
  return {
    results: searchResults,
    loading,
    error: error?.message,
    refetch
  };
}