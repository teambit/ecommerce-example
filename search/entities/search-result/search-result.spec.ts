import { describe, it, expect } from 'vitest';
import { SearchResult } from './search-result.js';
import { mockSearchResult } from './search-result.mock.js';

describe('SearchResult', () => {
  it('should create a SearchResult instance from a plain object', () => {
    const mock = mockSearchResult();
    const searchResult = SearchResult.from(mock.toObject());
    expect(searchResult).toBeInstanceOf(SearchResult);
    expect(searchResult.id).toBe(mock.id);
  });

  it('should serialize a SearchResult instance into a plain object', () => {
    const mock = mockSearchResult();
    const plainObject = mock.toObject();
    expect(plainObject.id).toBe(mock.id);
    expect(plainObject.relevancyScore).toBe(mock.relevancyScore);
  });

  it('should create a valid mock search result', () => {
    const mock = mockSearchResult();
    expect(mock).toBeInstanceOf(SearchResult);
    expect(typeof mock.id).toBe('string');
    expect(typeof mock.relevancyScore).toBe('number');
  });
});