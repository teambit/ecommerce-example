import React from 'react';
import { Flex } from '@shop-online/design.layouts.flex';
import { SearchResult } from '@shop-online/search.entities.search-result';
import classNames from 'classnames';
import styles from './search-results-list.module.scss';
import { SearchResultCard } from './search-result-card.js';

export type SearchResultsListProps = {
  /**
   * Array of search results to display
   */
  results: SearchResult[];
  
  /**
   * Number of columns to display in the grid on desktop
   * @default 3
   */
  columns?: number;
  
  /**
   * Callback when a search result is clicked
   */
  onResultClick?: (result: SearchResult) => void;
  
  /**
   * Custom class name for styling
   */
  className?: string;
  
  /**
   * Custom inline styles
   */
  style?: React.CSSProperties;
  
  /**
   * Custom class name for each result card
   */
  resultCardClassName?: string;
  
  /**
   * Show empty state when no results are found
   * @default true
   */
  showEmptyState?: boolean;
};

export function SearchResultsList({
  results = [],
  columns = 3,
  onResultClick,
  className,
  style,
  resultCardClassName,
  showEmptyState = true,
}: SearchResultsListProps) {
  if (results.length === 0 && showEmptyState) {
    return (
      <div className={styles.emptyState}>
        <h3 className={styles.emptyStateTitle}>No results found</h3>
        <p className={styles.emptyStateDescription}>
          Try adjusting your search terms or explore our popular categories
        </p>
      </div>
    );
  }

  return (
    <div 
      className={classNames(styles.container, className)} 
      style={{
        ...style,
        '--grid-columns': columns,
      } as React.CSSProperties}
    >
      <Flex 
        wrap="wrap"
        gap="20px"
        className={styles.resultsGrid}
        fullWidth
      >
        {results.map((result) => (
          <SearchResultCard
            key={result.id}
            result={result}
            onClick={() => onResultClick?.(result)}
            className={classNames(styles.resultCard, resultCardClassName)}
          />
        ))}
      </Flex>
    </div>
  );
}