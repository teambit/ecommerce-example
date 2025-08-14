/* eslint-disable no-console */
import { MemoryRouter } from 'react-router-dom';
import { SearchFilters } from './search-filters.js';

export const BasicSearchFilters = () => {
  const categories = [
    { value: 'running', label: 'Running' },
    { value: 'basketball', label: 'Basketball' },
    { value: 'training', label: 'Training' },
    { value: 'casual', label: 'Casual' }
  ];

  const priceRanges = [
    { value: '0-50', label: '$0 - $50' },
    { value: '50-100', label: '$50 - $100' },
    { value: '100-200', label: '$100 - $200' },
    { value: '200+', label: '$200+' }
  ];

  const sizes = [
    { value: '7', label: 'US 7' },
    { value: '8', label: 'US 8' },
    { value: '9', label: 'US 9' },
    { value: '10', label: 'US 10' },
    { value: '11', label: 'US 11' }
  ];

  return (
    <MemoryRouter>
      <div style={{ background: '#f5f5f5', padding: '2rem', maxWidth: '800px' }}>
        <SearchFilters 
          categories={categories}
          priceRanges={priceRanges}
          sizes={sizes}
          onApplyFilters={(filters) => console.log('Applied filters:', filters)}
          onResetFilters={() => console.log('Filters reset')}
        />
      </div>
    </MemoryRouter>
  );
};

export const SearchFiltersWithPreselectedValues = () => {
  const categories = [
    { value: 'running', label: 'Running' },
    { value: 'basketball', label: 'Basketball' },
    { value: 'training', label: 'Training' },
    { value: 'casual', label: 'Casual' }
  ];

  const priceRanges = [
    { value: '0-50', label: '$0 - $50' },
    { value: '50-100', label: '$50 - $100' },
    { value: '100-200', label: '$100 - $200' },
    { value: '200+', label: '$200+' }
  ];

  const sizes = [
    { value: '7', label: 'US 7' },
    { value: '8', label: 'US 8' },
    { value: '9', label: 'US 9' },
    { value: '10', label: 'US 10' },
    { value: '11', label: 'US 11' }
  ];

  return (
    <MemoryRouter>
      <div style={{ background: '#f5f5f5', padding: '2rem', maxWidth: '800px' }}>
        <SearchFilters 
          categories={categories}
          priceRanges={priceRanges}
          sizes={sizes}
          selectedCategory="basketball"
          selectedPriceRange="100-200"
          selectedSize="9"
          onApplyFilters={(filters) => console.log('Applied filters:', filters)}
          onResetFilters={() => console.log('Filters reset')}
        />
      </div>
    </MemoryRouter>
  );
};

export const SearchFiltersWithIndividualHandlers = () => {
  const categories = [
    { value: 'running', label: 'Running' },
    { value: 'basketball', label: 'Basketball' },
    { value: 'training', label: 'Training' },
    { value: 'casual', label: 'Casual' }
  ];

  const priceRanges = [
    { value: '0-50', label: '$0 - $50' },
    { value: '50-100', label: '$50 - $100' },
    { value: '100-200', label: '$100 - $200' },
    { value: '200+', label: '$200+' }
  ];

  const sizes = [
    { value: '7', label: 'US 7' },
    { value: '8', label: 'US 8' },
    { value: '9', label: 'US 9' },
    { value: '10', label: 'US 10' },
    { value: '11', label: 'US 11' }
  ];

  return (
    <MemoryRouter>
      <div style={{ background: '#f5f5f5', padding: '2rem', maxWidth: '800px' }}>
        <SearchFilters 
          categories={categories}
          priceRanges={priceRanges}
          sizes={sizes}
          onCategoryChange={(category) => console.log('Category changed:', category)}
          onPriceRangeChange={(priceRange) => console.log('Price range changed:', priceRange)}
          onSizeChange={(size) => console.log('Size changed:', size)}
          onApplyFilters={(filters) => console.log('Applied filters:', filters)}
          onResetFilters={() => console.log('Filters reset')}
        />
      </div>
    </MemoryRouter>
  );
};