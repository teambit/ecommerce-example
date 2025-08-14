import React from 'react';
import { MemoryRouter } from 'react-router-dom';
import { mockSearchResults, SearchResult } from '@shop-online/search.entities.search-result';
import { SearchResultsList } from './search-results-list.js';

// Basic composition with default props
export const BasicSearchResultsList = () => {
  const results = mockSearchResults();
  
  return (
    <MemoryRouter>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px' }}>
        <SearchResultsList 
          results={results} 
          onResultClick={(result) => console.log('Result clicked:', result.id)}
        />
      </div>
    </MemoryRouter>
  );
};

// Composition with different column count
export const TwoColumnLayout = () => {
  const results = mockSearchResults();
  
  return (
    <MemoryRouter>
      <div style={{ maxWidth: '900px', margin: '0 auto', padding: '20px' }}>
        <SearchResultsList 
          results={results}
          columns={2}
          onResultClick={(result) => console.log('Result clicked:', result.id)}
        />
      </div>
    </MemoryRouter>
  );
};

// Empty state composition
export const EmptySearchResults = () => {
  const emptyResults: SearchResult[] = [];
  
  return (
    <MemoryRouter>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px' }}>
        <SearchResultsList 
          results={emptyResults}
          showEmptyState={true}
        />
      </div>
    </MemoryRouter>
  );
};

// Custom styling composition
export const CustomStyledResults = () => {
  const results = mockSearchResults().slice(0, 6);
  
  return (
    <MemoryRouter>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px', backgroundColor: '#f5f5f5' }}>
        <SearchResultsList 
          results={results}
          columns={3}
          className="custom-results-container"
          resultCardClassName="custom-result-card"
          style={{ padding: '20px', backgroundColor: '#fff' }}
          onResultClick={(result) => console.log('Result clicked:', result.id)}
        />
      </div>
    </MemoryRouter>
  );
};