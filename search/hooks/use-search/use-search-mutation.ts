import { useMutation, gql } from '@apollo/client';
import { SearchResult } from '@shop-online/search.entities.search-result';

const INDEX_MUTATION = gql`
  mutation IndexData($options: IndexOptions) {
    index(options: $options) {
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
 * Options for indexing data
 */
export type IndexOptions = {
  /**
   * Optional index name to specify which index to update
   */
  indexName?: string;
};

/**
 * Result type for index mutation
 */
export type IndexResult = {
  /**
   * Function to trigger indexing
   */
  indexData: (options: IndexOptions) => Promise<SearchResult[]>;
  
  /**
   * The indexed data results
   */
  data?: SearchResult[];
  
  /**
   * Loading state
   */
  loading: boolean;
  
  /**
   * Error message if indexing failed
   */
  error?: string;
};

/**
 * Hook for updating search index data
 * 
 * @returns Function to trigger indexing, along with data, loading state and error
 */
export function useSearchIndexing(): IndexResult {
  const [indexMutation, { data, loading, error }] = useMutation(INDEX_MUTATION);
  
  /**
   * Triggers the index mutation with the provided options
   * 
   * @param options - Index options
   * @returns Promise that resolves to an array of SearchResult objects
   */
  const indexData = async (options: IndexOptions): Promise<SearchResult[]> => {
    try {
      const result = await indexMutation({
        variables: { options }
      });
      
      // Transform the returned data to SearchResult objects
      return result.data.index.map((item: any) => SearchResult.from(item));
    } catch (err) {
      console.error('Error indexing data:', err);
      throw err;
    }
  };
  
  // Transform the data to SearchResult objects
  const indexedResults = data?.index 
    ? data.index.map((result: any) => SearchResult.from(result))
    : undefined;
  
  return {
    indexData,
    data: indexedResults,
    loading,
    error: error?.message
  };
}