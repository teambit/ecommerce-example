import type { Option } from '@shop-online/design.inputs.select-list';
import type { Filter } from './filter-type.js';

/**
 * Props for the SearchFilters component
 */
export type SearchFiltersProps = {
  /**
   * Array of category options
   */
  categories?: Option[];
  
  /**
   * Array of price range options
   */
  priceRanges?: Option[];
  
  /**
   * Array of size options
   */
  sizes?: Option[];
  
  /**
   * Callback when category filter changes
   */
  onCategoryChange?: (category: string) => void;
  
  /**
   * Callback when price range filter changes
   */
  onPriceRangeChange?: (priceRange: string) => void;
  
  /**
   * Callback when size filter changes
   */
  onSizeChange?: (size: string) => void;
  
  /**
   * Callback when apply filters button is clicked
   */
  onApplyFilters?: (filters: Filter) => void;
  
  /**
   * Callback when reset filters button is clicked
   */
  onResetFilters?: () => void;
  
  /**
   * Currently selected category
   */
  selectedCategory?: string;
  
  /**
   * Currently selected price range
   */
  selectedPriceRange?: string;
  
  /**
   * Currently selected size
   */
  selectedSize?: string;
  
  /**
   * Additional CSS class name
   */
  className?: string;
  
  /**
   * Additional inline styles
   */
  style?: React.CSSProperties;
};