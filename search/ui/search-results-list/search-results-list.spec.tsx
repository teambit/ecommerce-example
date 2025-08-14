import React from 'react';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { mockSearchResults } from '@shop-online/search.entities.search-result';
import { SearchResultsList } from './search-results-list.js';
import styles from './search-results-list.module.scss';

describe('SearchResultsList', () => {
  it('should render search results', () => {
    const results = mockSearchResults();
    const { container } = render(
      <MemoryRouter>
        <SearchResultsList results={results} />
      </MemoryRouter>
    );

    const resultCards = container.querySelectorAll(`.${styles.resultCard}`);
    expect(resultCards.length).toBe(results.length);
  });

  it('should display empty state when no results are found and showEmptyState is true', () => {
    const { container } = render(
      <MemoryRouter>
        <SearchResultsList results={[]} showEmptyState={true} />
      </MemoryRouter>
    );

    const emptyStateTitle = container.querySelector(`.${styles.emptyStateTitle}`);
    expect(emptyStateTitle).toBeInTheDocument();
  });

  it('should not display empty state when no results are found and showEmptyState is false', () => {
    const { container } = render(
      <MemoryRouter>
        <SearchResultsList results={[]} showEmptyState={false} />
      </MemoryRouter>
    );

    const emptyStateTitle = container.querySelector(`.${styles.emptyStateTitle}`);
    expect(emptyStateTitle).toBeNull();
  });
});