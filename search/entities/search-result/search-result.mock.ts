import { v4 as uuidv4 } from 'uuid';
import { SearchResult } from './search-result.js';
import { PlainSearchResult } from './search-result-type.js';

/**
 * Generates mock search result data for development and testing.
 * @param override Optional partial object to override default mock values
 * @returns An array of SearchResult instances
 */
export function mockSearchResults(override?: Partial<PlainSearchResult>): SearchResult[] {
  return [
    SearchResult.from({
      id: override?.id || uuidv4(),
      product: override?.product || {
        id: uuidv4(),
        name: 'Running Shoes XZ500',
        price: 129.99,
        imageUrl: 'https://example.com/images/running-shoes-xz500.jpg'
      },
      category: override?.category || {
        id: uuidv4(),
        name: 'Running'
      },
      relevancyScore: override?.relevancyScore || 95,
      title: override?.title || 'Running Shoes XZ500',
      description: override?.description || 'High-performance running shoes with advanced cushioning technology.',
      type: override?.type || 'product'
    }),
    SearchResult.from({
      id: override?.id || uuidv4(),
      product: override?.product || {
        id: uuidv4(),
        name: 'Basketball Shoes Pro7',
        price: 159.99,
        imageUrl: 'https://example.com/images/basketball-shoes-pro7.jpg'
      },
      category: override?.category || {
        id: uuidv4(),
        name: 'Basketball'
      },
      relevancyScore: override?.relevancyScore || 87,
      title: override?.title || 'Basketball Shoes Pro7',
      description: override?.description || 'Professional basketball shoes with superior ankle support and grip.',
      type: override?.type || 'product'
    }),
    SearchResult.from({
      id: override?.id || uuidv4(),
      category: override?.category || {
        id: uuidv4(),
        name: 'Trail Running'
      },
      relevancyScore: override?.relevancyScore || 82,
      title: override?.title || 'Trail Running Collection',
      description: override?.description || 'Explore our collection of trail running shoes for all terrains.',
      type: override?.type || 'category'
    })
  ];
}

/**
 * Generates a single mock search result for development and testing.
 * @param override Optional partial object to override default mock values
 * @returns A single SearchResult instance
 */
export function mockSearchResult(override?: Partial<PlainSearchResult>): SearchResult {
  return mockSearchResults(override)[0];
}