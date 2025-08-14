import { SymphonyPlatformAspect, type SymphonyPlatformNode } from '@bitdev/symphony.symphony-platform';
import { SportsShoesPlatformAspect, type SportsShoesPlatformNode } from '@shop-online/sports-shoes-platform.sports-shoes-platform';
import { getModelForClass } from '@typegoose/typegoose';
import type { SearchConfig } from './search-config.js';
import { SearchType, SearchTypeSlot } from './search-type.js';
import { SearchItem, SearchItemSlot } from './search-item.js';
import { searchGqlSchema } from './search.graphql.js'
import { SearchResult } from './entities/search-result.js';
import { SearchOptions } from './search-options.js';
import { IndexOptions } from './index-options.js';
import { ProductRepository } from './product-repository.js';
import { ProductModel, productModelMock } from './product.model.js';

export class SearchNode {
  constructor(
    private searchConfig: SearchConfig,
    private searchTypeSlot: SearchTypeSlot,
    private searchItemSlot: SearchItemSlot,
    private symphonyPlatform: SymphonyPlatformNode,
    private sportsShoesPlatform: SportsShoesPlatformNode,
  ) {}

  /**
   * register a list of search type.
   */
  registerSearchType(searchTypes: SearchType[]) {
    this.searchTypeSlot.register(searchTypes);
    return this;
  }

  /**
   * list all search type.
   */
  listSearchTypes() {
    return this.searchTypeSlot.flatValues();
  }

  /**
   * register a list of search item.
   */
  registerSearchItem(searchItems: SearchItem[]) {
    this.searchItemSlot.register(searchItems);
    return this;
  }

  /**
   * list all search item.
   */
  listSearchItems() {
    return this.searchItemSlot.flatValues();
  }

  async search(options: SearchOptions, user?: any): Promise<SearchResult[]> {
    const query = options.query || '';
    const limit = options.limit || 10;
    const offset = options.offset || 0;
    const {searchType} = options;

    const products = [];
    return products.map(product => SearchResult.from({
      id: product.id,
      title: product.productName,
      description: 'Product description',
    }));
  }

  async index(options?: IndexOptions, user?: any): Promise<SearchResult[]> {
     const products = [];
     return products.map(product => SearchResult.from({
       id: product.id,
       title: product.productName,
       description: 'Product description',
     }));
  }

  static dependencies = [SymphonyPlatformAspect, SportsShoesPlatformAspect];

  static async provider(
    [symphonyPlatform, sportsShoesPlatform]: [SymphonyPlatformNode, SportsShoesPlatformNode],
    config: SearchConfig,
    [searchTypeSlot, searchItemSlot]: [SearchTypeSlot, SearchItemSlot]
  ) {
    const productModel = getModelForClass(ProductModel);
    const search = new SearchNode(config, searchTypeSlot, searchItemSlot, symphonyPlatform, sportsShoesPlatform);

    const gqlSchema = searchGqlSchema(search);

    symphonyPlatform.registerBackendServer([
      {
        gql: gqlSchema,
      }
    ]);

    return search;
  }
}

export default SearchNode;