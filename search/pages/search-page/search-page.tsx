/* eslint-disable @typescript-eslint/no-use-before-define */
import React, { useState, useEffect } from 'react';
import { PageLayout } from '@shop-online/design.layouts.page-layout';
import { useSearch, SearchQueryOptions } from '@shop-online/search.hooks.use-search';
import { SearchResultsList } from '@shop-online/search.ui.search-results-list';
import { SearchFilters, Filter } from '@shop-online/search.ui.search-filters';
import { Heading } from '@shop-online/design.typography.heading';
import styles from './search-page.module.scss';

/**
 * Sort option for search results
 */
type SortOption = {
  /**
   * Label to display in the sort dropdown
   */
  label: string;
  /**
   * Value used for sorting logic
   */
  value: string;
};

/**
 * Search page component that displays search results with filtering and sorting options
 */
export function SearchPage() {
  // State for search query and filters
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedFilter, setSelectedFilter] = useState<Filter>({
    category: '',
    priceRange: '',
    size: ''
  });
  const [sortOption, setSortOption] = useState<string>('relevance');
  
  // Get search query from URL
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const query = urlParams.get('q') || '';
    setSearchQuery(query);
  }, []);

  // Search options for the useSearch hook
  const searchOptions: SearchQueryOptions = {
    query: searchQuery,
    limit: 50
  };

  // Fetch search results
  const { results, loading, error } = useSearch(searchOptions);

  // Sort the results based on the selected sort option
  const sortedResults = React.useMemo(() => {
    if (!results.length) return [];
    
    const sortedData : any = [...results];
    
    switch (sortOption) {
      case 'price-low-high':
        return sortedData.sort((a, b) => 
          (a.data?.price || 0) - (b.data?.price || 0)
        );
      case 'price-high-low':
        return sortedData.sort((a, b) => 
          (b.data?.price || 0) - (a.data?.price || 0)
        );
      case 'newest':
        return sortedData.sort((a, b) => 
          new Date(b.data?.createdAt || 0).getTime() - 
          new Date(a.data?.createdAt || 0).getTime()
        );
      case 'name-a-z':
        return sortedData.sort((a, b) => 
          a.title.localeCompare(b.title)
        );
      case 'name-z-a':
        return sortedData.sort((a, b) => 
          b.title.localeCompare(a.title)
        );
      default: // relevance (default from the API)
        return sortedData;
    }
  }, [results, sortOption]);

  // Filter results based on selected filters
  const filteredResults = React.useMemo(() => {
    if (!sortedResults.length) return [];
    
    return sortedResults.filter(result => {
      const matchesCategory = !selectedFilter.category || 
        result.data?.category === selectedFilter.category;
      
      const matchesPriceRange = !selectedFilter.priceRange || 
        isPriceInRange(result.data?.price, selectedFilter.priceRange);
      
      const matchesSize = !selectedFilter.size || 
        (result.data?.sizes && result.data.sizes.includes(selectedFilter.size));
      
      return matchesCategory && matchesPriceRange && matchesSize;
    });
  }, [sortedResults, selectedFilter]);

  // Available sort options
  const sortOptions: SortOption[] = [
    { label: 'Relevance', value: 'relevance' },
    { label: 'Price: Low to High', value: 'price-low-high' },
    { label: 'Price: High to Low', value: 'price-high-low' },
    { label: 'Newest', value: 'newest' },
    { label: 'Name: A-Z', value: 'name-a-z' },
    { label: 'Name: Z-A', value: 'name-z-a' }
  ];

  // Filter categories based on available products
  const categories = React.useMemo(() => {
    if (!results.length) return [];
    
    const uniqueCategories = new Set<string>();
    (results as any).forEach(result => {
      if (result.data?.category) {
        uniqueCategories.add(result.data.category);
      }
    });
    
    return Array.from(uniqueCategories).map(category => ({
      label: category,
      value: category
    }));
  }, [results]);

  // Filter price ranges
  const priceRanges = [
    { label: 'Under $50', value: 'under-50' },
    { label: '$50 - $100', value: '50-100' },
    { label: '$100 - $150', value: '100-150' },
    { label: '$150 - $200', value: '150-200' },
    { label: 'Over $200', value: 'over-200' }
  ];

  // Filter sizes based on available products
  const sizes = React.useMemo(() => {
    if (!results.length) return [];
    
    const uniqueSizes = new Set<string>();
    (results as any).forEach(result => {
      if (result.data?.sizes && Array.isArray(result.data.sizes)) {
        result.data.sizes.forEach(size => uniqueSizes.add(size));
      }
    });
    
    return Array.from(uniqueSizes).map(size => ({
      label: size,
      value: size
    }));
  }, [results]);

  // Handle filter changes
  const handleFilterChange = (newFilter: Filter) => {
    setSelectedFilter(newFilter);
  };

  // Handle result click
  const handleResultClick = (result) => {
    // Navigate to product detail page
    window.location.href = `/products/${result.id}`;
  };

  // Handle sort change
  const handleSortChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setSortOption(event.target.value);
  };

  // Helper function to check if a price is within a price range
  const isPriceInRange = (price?: number, range?: string): boolean => {
    if (!price || !range) return true;
    
    switch (range) {
      case 'under-50':
        return price < 50;
      case '50-100':
        return price >= 50 && price <= 100;
      case '100-150':
        return price >= 100 && price <= 150;
      case '150-200':
        return price >= 150 && price <= 200;
      case 'over-200':
        return price > 200;
      default:
        return true;
    }
  };

  return (
    <PageLayout 
      title={`Search Results for "${searchQuery}"`}
      description={`Browse search results for "${searchQuery}"`}
      keywords={`search, ${searchQuery}, products, shop online`}
      className={styles.searchPage}
    >
      <div className={styles.searchHeader}>
        <Heading level={1} visualLevel={2}>
          {searchQuery ? `Search Results for "${searchQuery}"` : 'Search Results'}
        </Heading>
        <div className={styles.resultsCount}>
          {loading ? 'Loading...' : `${filteredResults.length} results found`}
        </div>
      </div>

      <div className={styles.searchContent}>
        <aside className={styles.filterPanel}>
          <Heading level={2} visualLevel={4}>Filters</Heading>
          <SearchFilters
            categories={categories}
            priceRanges={priceRanges}
            sizes={sizes}
            onCategoryChange={(category) => handleFilterChange({...selectedFilter, category})}
            onPriceRangeChange={(priceRange) => handleFilterChange({...selectedFilter, priceRange})}
            onSizeChange={(size) => handleFilterChange({...selectedFilter, size})}
            onApplyFilters={handleFilterChange}
            onResetFilters={() => setSelectedFilter({category: '', priceRange: '', size: ''})}
            selectedCategory={selectedFilter.category}
            selectedPriceRange={selectedFilter.priceRange}
            selectedSize={selectedFilter.size}
            className={styles.filters}
          />
        </aside>

        <div className={styles.resultsContainer}>
          <div className={styles.sortOptions}>
            <label htmlFor="sort-select" className={styles.sortLabel}>Sort by:</label>
            <select
              id="sort-select"
              className={styles.sortSelect}
              value={sortOption}
              onChange={handleSortChange}
            >
              {sortOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          {loading ? (
            <div className={styles.loading}>Loading search results...</div>
          ) : error ? (
            <div className={styles.error}>
              <p>Error loading search results. Please try again.</p>
              <p>{error}</p>
            </div>
          ) : (
            <SearchResultsList
              results={filteredResults}
              columns={3}
              onResultClick={handleResultClick}
              className={styles.resultsList}
              resultCardClassName={styles.resultCard}
              showEmptyState
            />
          )}
        </div>
      </div>
    </PageLayout>
  );
}