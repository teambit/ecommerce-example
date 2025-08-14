// @ts-nocheck
import { useState, useEffect } from 'react';
import classNames from 'classnames';
import { Button } from '@shop-online/design.actions.button';
import { SelectList } from '@shop-online/design.inputs.select-list';
import type { SearchFiltersProps } from './search-filters-props.js';
import styles from './search-filters.module.scss';

/**
 * A component that provides filtering options for search results including
 * category, price range, and size filters.
 */
export function SearchFilters({
  categories = [],
  priceRanges = [],
  sizes = [],
  onCategoryChange,
  onPriceRangeChange,
  onSizeChange,
  onApplyFilters,
  onResetFilters,
  className,
  style,
  selectedCategory = '',
  selectedPriceRange = '',
  selectedSize = '',
}: SearchFiltersProps): JSX.Element {
  const [category, setCategory] = useState<string>(selectedCategory);
  const [priceRange, setPriceRange] = useState<string>(selectedPriceRange);
  const [size, setSize] = useState<string>(selectedSize);
  const [filtersChanged, setFiltersChanged] = useState<boolean>(false);

  useEffect(() => {
    // Check if filters have been changed from their initial state
    const hasChanges = 
      category !== selectedCategory || 
      priceRange !== selectedPriceRange || 
      size !== selectedSize;
    
    setFiltersChanged(hasChanges);
  }, [category, priceRange, size, selectedCategory, selectedPriceRange, selectedSize]);

  const handleCategoryChange = (value: string) => {
    setCategory(value);
    if (onCategoryChange) {
      onCategoryChange(value);
    }
  };

  const handlePriceRangeChange = (value: string) => {
    setPriceRange(value);
    if (onPriceRangeChange) {
      onPriceRangeChange(value);
    }
  };

  const handleSizeChange = (value: string) => {
    setSize(value);
    if (onSizeChange) {
      onSizeChange(value);
    }
  };

  const handleApplyFilters = () => {
    if (onApplyFilters) {
      onApplyFilters({
        category,
        priceRange,
        size,
      });
    }
    setFiltersChanged(false);
  };

  const handleResetFilters = () => {
    setCategory('');
    setPriceRange('');
    setSize('');
    
    if (onResetFilters) {
      onResetFilters();
    }
  };

  return (
    <div className={classNames(styles.filters, className)} style={style}>
      <h2 className={styles.heading}>Refine Results</h2>
      
      <div className={styles.filterSection}>
        <SelectList
          label="Category"
          options={categories}
          value={category}
          onChange={handleCategoryChange}
          placeholder="Select category"
          className={styles.select}
        />
      </div>
      
      <div className={styles.filterSection}>
        <SelectList
          label="Price Range"
          options={priceRanges}
          value={priceRange}
          onChange={handlePriceRangeChange}
          placeholder="Select price range"
          className={styles.select}
        />
      </div>
      
      <div className={styles.filterSection}>
        <SelectList
          label="Size"
          options={sizes}
          value={size}
          onChange={handleSizeChange}
          placeholder="Select size"
          className={styles.select}
        />
      </div>
      
      <div className={styles.filterActions}>
        <Button 
          appearance="primary" 
          onClick={handleApplyFilters}
          disabled={!filtersChanged}
          className={styles.applyButton}
        >
          Apply Filters
        </Button>
        
        <Button 
          appearance="tertiary" 
          onClick={handleResetFilters}
          className={styles.resetButton}
          disabled={!category && !priceRange && !size}
        >
          Reset
        </Button>
      </div>
    </div>
  );
}