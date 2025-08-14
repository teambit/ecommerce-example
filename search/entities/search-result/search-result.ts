import { PlainSearchResult } from "./search-result-type.js";

export class SearchResult {
  constructor(
    /**
     * Unique identifier of the search result.
     */
    readonly id: string,

    /**
     * Relevancy score of the search result (0-100).
     */
    readonly relevancyScore: number,

    /**
     * Title of the search result.
     */
    readonly title: string,

    /**
     * Description of the search result.
     */
    readonly description: string,

    /**
     * Type of the search result (e.g., 'product', 'category').
     */
    readonly type: string,
    /**
     * Product information related to the search result.
     */
    readonly product?: {
      /**
       * Product ID.
       */
      readonly id: string;
      
      /**
       * Product name.
       */
      readonly name: string;
      
      /**
       * Product price.
       */
      readonly price: number;
      
      /**
       * URL to the product image.
       */
      readonly imageUrl?: string;
    },

    /**
     * Category information related to the search result.
     */
    readonly category?: {
      /**
       * Category ID.
       */
      readonly id: string;
      
      /**
       * Category name.
       */
      readonly name: string;
    },
  ) {}

  /**
   * Serialize a SearchResult instance into a plain object.
   */
  toObject(): PlainSearchResult {
    return {
      id: this.id,
      product: this.product,
      category: this.category,
      relevancyScore: this.relevancyScore,
      title: this.title,
      description: this.description,
      type: this.type
    };
  }

  /**
   * Create a SearchResult instance from a plain object.
   */
  static from(plainSearchResult: PlainSearchResult): SearchResult {
    return new SearchResult(
      plainSearchResult.id,
      plainSearchResult.relevancyScore,
      plainSearchResult.title,
      plainSearchResult.description,
      plainSearchResult.type,
      plainSearchResult.product,
      plainSearchResult.category,
    );
  }
}